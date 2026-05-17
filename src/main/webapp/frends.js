$.ajax({
	url:'/wechat/Friend',
	type:'POST',
	data:{}
})
// Ajaxリクエストが成功した時発動
.done( (data) => {
	$('#res').html(data);
})
			
			
