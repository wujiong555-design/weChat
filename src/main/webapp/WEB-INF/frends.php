<?php
session_start();

$email = $_SESSION["email"];



// DB接続例：mysqli_xxx関数を使う
$link = mysqli_connect("localhost", "root", "", "test");

$ress = [];

$r = mysqli_query($link, "SELECT `to` FROM `frends` WHERE `from`='$email' ");
while($row = mysqli_fetch_assoc($r)){
	$ress[] = "<a href='ms.html?email=".$row["to"]."'>".$row["to"]."</a>";
}

$r = mysqli_query($link, "SELECT `from` FROM `frends` WHERE `to`='$email' ");
while($row = mysqli_fetch_assoc($r)){
	$ress[] = "<a href='ms.html?email=".$row["from"]."'>".$row["from"]."</a>";
}

$resStr = "";
if(count($ress)>=1){
	$resStr = implode("<br>", $ress);
	echo $resStr;

}else{
	echo "no frends";
}
?>