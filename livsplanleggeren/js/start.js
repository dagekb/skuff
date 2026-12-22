/* Tegner Livsplanleggeren når alle filene er lastet (lastes sist). */
render();
lastVaer(false);
SKY.start();
SKY.klar(() => { lastVaer(false); render(); });      // stedet kan ha kommet fra databasen
if (typeof PENGER !== "undefined") PENGER.hent().then(nytt => { if (nytt) render(); });
