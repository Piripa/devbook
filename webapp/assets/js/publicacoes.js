$('#nova-publicacao').on('submit', criarPublicacao);


$(document).on('click', '.curtir-publicacao', curtirPublicacao);
$(document).on('click', '.descurtir-publicacao', descurtirPublicacao)

$('#atualizar-publicacao').on('click', atualizarPublicacao)

$('.deletar-publicacao').on('click', deletarPublicacao)

function criarPublicacao(evento) {
    evento.preventDefault();

    $.ajax({
        url: "/publicacoes",
        method: "POST",
        data: {
            titulo: $('#titulo').val(),
            conteudo: $('#conteudo').val(),
        }
    }).done(function() {
        window.location = "/home";
    }).fail(function() {
        Swal.fire("Ops...", "Erro ao criar a publicação!", "error");
    })
}

function curtirPublicacao(evento){
    evento.preventDefault();

    const elementoClicaco = $(evento.target);
    const publicacaoID = elementoClicaco.closest('div').data('publicacao-id')

    elementoClicaco.prop('disabled',true)
    $.ajax({
        url : `/publicacoes/${publicacaoID}/curtir`,
        method : "POST"
    }).done(function(){
            const contadorDeCurtidas = elementoClicaco.next('span')
            const quantiadeDeCurtidas = parseInt(contadorDeCurtidas.text());

            contadorDeCurtidas.text(quantiadeDeCurtidas + 1)

            elementoClicaco.addClass('descurtir-publicacao');
            elementoClicado.addClass('text-danger')
            elementoClicado.removeClass('curtir-publicacao')
    }).fail(function(){
        Swal.fire("Ops...", "Error ao curtir!", "error");
    }).always(function(){
        elementoClicaco.prop('disabled',false)
    })


}

function descurtirPublicacao(evento){
    evento.preventDefault();

    const elementoClicaco = $(evento.target);
    const publicacaoID = elementoClicaco.closest('div').data('publicacao-id')

    elementoClicaco.prop('disabled',true)
    $.ajax({
        url : `/publicacoes/${publicacaoID}/descurtir`,
        method : "POST"
    }).done(function(){
            const contadorDeCurtidas = elementoClicaco.next('span')
            const quantiadeDeCurtidas = parseInt(contadorDeCurtidas.text());

            contadorDeCurtidas.text(quantiadeDeCurtidas - 1)

            elementoClicaco.removeClass('descurtir-publicacao');
            elementoClicado.removeClass('text-danger')
            elementoClicado.addClass('curtir-publicacao')
    }).fail(function(){
        Swal.fire("Ops...", "Error ao descurtir!", "error");
    }).always(function(){
        elementoClicaco.prop('disabled',false)
    })

}

function atualizarPublicacao(evento){
    $(this).prop('disabled',false)

    const publicacaoId = $(this).data('publicacao-id')

    $.ajax({
        url: `/publicacoes/${publicacaoId}`,
        method: "PUT",
        data:{
            titulo: $('#titulo').val(),
            conteudo: $('#conteudo').val()
        }
    }).done(function(){
        Swal.fire(
            'Sucesso!', 'Publicacao editada com sucesso!', 'success'
        ).then(function(){
            window.location = "/home"
        })
    }).fail(function(){
        Swal.fire("Ops...", "Erro ao editar!", "error");
    }).always(function(){
        $('#atualizar-publicacao').prop('disabled',false)
    })
}

function deletarPublicacao(evento){
    evento.preventDefault();

    Swal.fire({
        title:"Atenção!",
        text: "Tem certeza que deseja excluir essa publicação?",
        showCancelButton: true,
        cancelButtonText: "Cancelar",
        icon: "warning"
    }).then(function(confirmacao){
        if(!confirmacao.value) return;

        const elementoClicaco = $(evento.target);
        const publicacao = elementoClicaco.closest('div')
        const publicacaoID = publicacao.data('publicacao-id')

        elementoClicaco.prop('disabled',true)

        $.ajax({
            url:`publicacoes/${publicacaoID}`,
            method: "DELETE"
        }).done(function(){
            publicacao.fadeOut("slow", function(){
                $(this).remove();
            })
        }).fail(function(){
        Swal.fire("Ops...", "Erro ao excluir a publicacao!", "error");
        })
    })




}