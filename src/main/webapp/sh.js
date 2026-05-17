
function x(){
			// Ajax button click
		

				$.ajax({
					url:'/wechat/Sh',
					type:'POST',
					data:{
						'email':$('#email').val()
					}
				})
				// Ajaxリクエストが成功した時発動
				.done( (data) => {
					$('#res').html(data);
					console.log(data);
				})
			
		

	}

	function y(){
			
				$.ajax({
					url:'/wechat/Addfrend',
					type:'POST',
					data:{
						'to':$('#email').val()
					}
				})
				// Ajaxリクエストが成功した時発動
				.done( (data) => {
					$('#res').html(data);
					console.log(data);
				})
			
			}


		