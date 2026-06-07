function animar(id, final){

  let valor = 0;

  const el = document.getElementById(id);

  const intervalo = setInterval(() => {

    valor++;
    el.innerHTML = valor;

    if(valor >= final){
      clearInterval(intervalo);
    }

  }, 30);

}

window.onload = () => {
  animar("n1", 12);
  animar("n2", 60);
  animar("n3", 95);
};