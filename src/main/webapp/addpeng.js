$(function(){
			// Ajax button click
			$('#ajax').on('click',function(){
				$.ajax({
					url:'/wechat/Addpeng',
					type:'POST',
					data:{
						'text':$('#text').val()
					}
				})
				// Ajaxリクエストが成功した時発動
				.done( (data) => {
					$('#res').html(data);
					console.log(data);
				})
			
			});
		});
