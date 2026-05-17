$(function(){
			// Ajax button click
			$('#ajax').on('click',function(){
				$.ajax({
					url:'/wechat/Login',
					type:'POST',
					data:{
						'email':$('#email').val(),
						'password':$('#password').val()
					}
				})
				// Ajaxリクエストが成功した時発動
				.done( (data) => {
					$('#res').html(data);
					console.log(data);
				})
			
			});
		});
