function YaziTura(){
    let durum;
    let sayi=Math.round(Math.random())
    if(sayi==0){
        durum="Tura";
    }else{
        durum="yazi";
    }
    console.log(durum);
}
YaziTura();