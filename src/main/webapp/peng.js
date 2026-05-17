$.ajax({
	url:'/wechat/Peng',
	type:'POST',
	data:{}
})
// Ajaxリクエストが成功した時発動
.done( (data) => {
	$('#res').html(data);
})
			


function addping(pengid){
	$.ajax({
	url:'/wechat/Addping',
	type:'POST',
	data:{
		'text':$('#'+pengid).val(),
		'pengid':pengid
			
	}
})
// Ajaxリクエストが成功した時発動
.done( (data) => {
	window.location.href= "./peng.html"; 
})


}	


