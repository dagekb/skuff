/* Tegner Livsplanleggeren når alle filene er lastet (lastes sist). */
render();
lastVaer(false);
SKY.start();
SKY.klar(render);
if (typeof PENGER !== "undefined") PENGER.hent().then(nytt => { if (nytt) render(); });
