package utils

import (
	"fmt"
	"html/template"
	"log"
	"net/http"
	"os"
	"path/filepath"
	"runtime"
)

var templates *template.Template

func CarregarTemplates() {
	_, filename, _, _ := runtime.Caller(0)
	dir := filepath.Dir(filename)
	viewsDir := filepath.Join(filepath.Dir(dir), "../views")
	tempDir := filepath.Join(filepath.Dir(dir), "../views/templates")

	fmt.Printf("🔍 Procurando templates em: %s\n", viewsDir)

	// Lista arquivos reais
	files, _ := filepath.Glob(filepath.Join(viewsDir, "*.html"))
	temps, _ := filepath.Glob(filepath.Join(tempDir, "*.html"))

	fmt.Printf("📁 Arquivos encontrados: %v\n", files)
	fmt.Printf("📁 Templates encontrados: %v\n", temps)

	files = append(files, temps...)

	for _, file := range files {
		content, _ := os.ReadFile(file)
		fmt.Printf("📄 %s (tamanho: %d bytes):\n%s\n\n", file, len(content), string(content[:100]))
	}

	templates = template.Must(template.ParseGlob(filepath.Join(tempDir, "*.html")))
	templates = template.Must(templates.ParseGlob(filepath.Join(viewsDir, "*.html")))
	fmt.Printf("✅ Templates carregados: %d\n", len(templates.Templates()))
	for _, t := range templates.Templates() {
		fmt.Printf("  - %s\n", t.Name())
	}
}

func ExecutarTemplate(w http.ResponseWriter, r *http.Request, template string, dados interface{}) {
	fmt.Printf("🎬 Renderizando template: %s\n", template)

	if templates == nil {
		http.Error(w, "Templates não carregados!", http.StatusInternalServerError)
		return
	}

	err := templates.ExecuteTemplate(w, template, dados)
	if err != nil {
		log.Printf("❌ Erro template %s: %v", template, err)
		http.Error(w, err.Error(), http.StatusInternalServerError)
	}
}
