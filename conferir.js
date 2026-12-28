(async function(){
	let botoes = document.querySelectorAll('.btn.btn-xs.tooltipView').length;
	for (let i = 0; i < botoes; i++){
		let botoes = document.querySelectorAll('.btn.btn-xs.tooltipView').length;
		if (document.getElementById('divSemServicoTomado').style.display !== 'none'){
			console.log('brecou');
			break;
		}
		if (botoes > 1) {
			i--
		}
		await new Promise(resolve => setTimeout(resolve, 1300));
		document.querySelector('.btn.btn-xs.tooltipView').click();
		if (document.readyState === 'complete') {
			console.log('Página totalmente carregada!');
			await new Promise(resolve => setTimeout(resolve, 700));
			if(document.querySelector('.btnMensagemValidacao.btn-danger')){
				document.querySelector('.btnMensagemValidacao.btn-danger').click();
				console.log('tem');
			}
			await new Promise(resolve => setTimeout(resolve, 1100));
			if (document.getElementById('btGroupServicoTomadoLiberarParaNFTS').style.display !== 'none'){
				document.getElementById('btServicoTomadoLiberarParaNFTS').click();
				console.log('conferir');
			} else if (document.getElementById('btGroupServicoTomadoMarcaParaConferido').style.display !== 'none'){
				document.getElementById('btServicoTomadoMarcaParaConferido').click();
				console.log('conferir');
			}
		} 
		if (document.getElementById('divMensagemValidacaoCodigoMunicipalCorrespondente').style.display === 'block'){
			alert('travou!');
			break;
		}
		if (document.getElementById('divMensagemValidacaoServicoNaoRelacionadoComTabelaFederal').style.display === 'block'){
			alert('travou!');
			break;
		}
		if (document.getElementById('btServicoTomadoRetirarConferencia').style.display !== 'none'){
			// alert('travou!');
			document.querySelector('.close[onclick*="FechaVisualizacaoServicoTomado"]').click()
			console.log('saiu');
			// break;
		}
		// if (document.getElementById('divMensagemValidacao').style.display === 'block'){
			// alert('travou!');
			// break;
		// }
	} 
})();