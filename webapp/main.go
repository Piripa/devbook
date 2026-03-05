package main

import (
	"fmt"
	"log"
	"net/http"
	"os"
	"webapp/src/config"
	"webapp/src/cookies"
	"webapp/src/router"
	"webapp/src/utils"
)

func main() {
	config.Carregar()
	cookies.Configurar()
	dir, _ := os.Getwd()
	fmt.Println("Diretório atual:", dir)

	utils.CarregarTemplates()
	r := router.Gerar()

	log.Fatal(http.ListenAndServe(fmt.Sprintf(":%d", config.Porta), r))
}
