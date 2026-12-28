(async function(){
	document.querySelector('.btn.btn-xs.tooltipView').click();
	if (document.readyState === 'complete') {
		console.log('Página totalmente carregada!');
		if(document.querySelector('.btnMensagemValidacao.btn-danger')){
			document.querySelector('.btnMensagemValidacao.btn-danger').click();
			console.log('tem');
		}
		await new Promise(resolve => setTimeout(resolve, 1000));
		if (document.getElementById('btGroupServicoTomadoLiberarParaNFTS').style.display !== 'none'){
			document.getElementById('btServicoTomadoLiberarParaNFTS').click();
			console.log('conferir');
		} else if (document.getElementById('btGroupServicoTomadoMarcaParaConferido').style.display !== 'none'){
			document.getElementById('btServicoTomadoMarcaParaConferido').click();
			console.log('conferir');
		}
	} 
})();