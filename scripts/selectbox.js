let select = document.querySelector(`select[name='type']`); // selectboxを取得

//価が変わったら
select.addEventListener(`change`, function () {
  if(select.value == 1) {
    document.querySelector(`#output`).innerHTML = `<div class="club-wrapper">
    <div class="club"><a href="#">3-A</a></div>
    <div class="club"><a href="#">3-B</a></div>
    <div class="club"><a href="#">3-C</a></div>
  </div>
  <div class="club-wrapper">
        <div class="club"><a href="#">3-D</a></div>
        <div class="club"><a href="./class-3-E.html">3-E</a></div>
        <div class="club"><a href="#">MA</a></div>`;
  }else if (select.value == 2){
    document.querySelector(`#output`).innerHTML = `<div class="club-wrapper">
    <div class="club"><a href="#">2-A</a></div>
    <div class="club"><a href="#">2-B</a></div>
    <div class="club"><a href="#">2-C</a></div>
  </div>
  <div class="club-wrapper">
        <div class="club"><a href="#">2-D</a></div>
        <div class="club"><a href="#">2-E</a></div>
        <div class="club"><a href="#">2-F</a></div>
        `;
  }else if (select.value == 3){
    document.querySelector(`#output`).innerHTML = `<div class="club-wrapper">
    <div class="club"><a href="#">1-A</a></div>
    <div class="club"><a href="#">1-B</a></div>
    <div class="club"><a href="#">1-C</a></div>
  </div>
  <div class="club-wrapper">
        <div class="club"><a href="#">1-D</a></div>
        <div class="club"><a href="#">1-E</a></div>
        <div class="club"><a href="#">1-F</a></div>`;
  }
  
  // <h2><a href="#">3-A</a></h2>
  // <h2><a href="#">3-B</a></h2>
  // <h2><a href="#">3-C</a></h2>
  // <h2><a href="#">3-D</a></h2>
  // <h2><a href="#">3-E</a></h2>
  // idがoutputのところのhtmlに入れる文字を設定している
});