
"use strict";
var KEY="tousi104",state=load();
function load(){try{var s=JSON.parse(localStorage.getItem(KEY));if(s&&s.entries)return s}catch(e){}return{entries:[],goals:{water:8,sleep:8,steps:10000}}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}}
function $(id){return document.getElementById(id)}
function bmi(w,hCm){if(!w||!hCm)return null;var m=hCm/100;return w/(m*m)}
function bmiLabel(b){if(b==null)return"—";if(b<18.5)return"Underweight range";if(b<25)return"Healthy range";if(b<30)return"Overweight range";return"Obese range"}
function latest(){return state.entries.length?state.entries[state.entries.length-1]:null}
function avg(key){var v=state.entries.map(function(e){return e[key]}).filter(function(x){return x!=null&&!isNaN(x)});return v.length?v.reduce(function(a,b){return a+b},0)/v.length:null}
function render(){
 var L=latest(),b=L?bmi(L.weight,L.height):null;
 var cards=[["Latest weight",L&&L.weight!=null?L.weight+" kg":"—"],["BMI",b?b.toFixed(1):"—"],["BMI category",bmiLabel(b)],
  ["Avg sleep",avg("sleep")!=null?avg("sleep").toFixed(1)+" h":"—"],["Avg steps",avg("steps")!=null?Math.round(avg("steps")).toLocaleString():"—"],
  ["Days logged",String(state.entries.length)]];
 $("stats").innerHTML=cards.map(function(c){return '<div class="stat"><b>'+c[1]+"</b><span>"+c[0]+"</span></div>"}).join("");
 $("gWater").value=state.goals.water;$("gSleep").value=state.goals.sleep;$("gSteps").value=state.goals.steps;
 if(!L){$("progress").innerHTML='<p class="empty">Log an entry to see goal progress.</p>'}
 else{$("progress").innerHTML=[["Water",L.water,state.goals.water,"glasses"],["Sleep",L.sleep,state.goals.sleep,"h"],["Steps",L.steps,state.goals.steps,""]].map(function(r){
   var pct=r[1]==null||!r[2]?0:Math.min(100,Math.round(r[1]/r[2]*100));
   return "<p><b>"+r[0]+":</b> "+(r[1]==null?"not logged":r[1]+" / "+r[2]+" "+r[3]+" ("+pct+"%)")+'</p><div class="bar"><i style="width:'+pct+'%"></i></div>'}).join("")}
 $("history").innerHTML=state.entries.length?"<table><tr><th>Date</th><th>Weight</th><th>BMI</th><th>Water</th><th>Sleep</th><th>Steps</th><th></th></tr>"+
  state.entries.slice().reverse().map(function(e){var bb=bmi(e.weight,e.height);
   return "<tr><td>"+e.date+"</td><td>"+(e.weight!=null?e.weight+" kg":"—")+"</td><td>"+(bb?bb.toFixed(1):"—")+"</td><td>"+(e.water!=null?e.water:"—")+"</td><td>"+(e.sleep!=null?e.sleep+" h":"—")+"</td><td>"+(e.steps!=null?e.steps.toLocaleString():"—")+"</td><td><button class='del ghost' data-d='"+e.date+"'>Delete</button></td></tr>"}).join("")+"</table>"
  :'<p class="empty">No entries yet — log your first day above.</p>';
 var btns=$("history").querySelectorAll?$("history").querySelectorAll(".del"):[];
 for(var i=0;i<btns.length;i++)(function(btn){btn.addEventListener("click",function(){state.entries=state.entries.filter(function(e){return e.date!==btn.dataset.d});save();render()})})(btns[i]);
 draw();
}
function draw(){
 var c=$("chart");if(!c||!c.getContext)return;var ctx=c.getContext("2d");if(!ctx)return;
 ctx.clearRect(0,0,c.width,c.height);ctx.fillStyle="#5b7a6e";ctx.font="13px sans-serif";
 var pts=state.entries.filter(function(e){return e.weight!=null});
 if(pts.length<2){ctx.fillText("Log weight on at least 2 days to see the trend line.",20,40);return}
 var ws=pts.map(function(e){return e.weight}),min=Math.min.apply(null,ws)-1,max=Math.max.apply(null,ws)+1;
 ctx.strokeStyle="#12a173";ctx.lineWidth=2.5;ctx.beginPath();
 pts.forEach(function(e,i){var x=40+i*(c.width-70)/(pts.length-1),y=c.height-30-(e.weight-min)/(max-min)*(c.height-60);
  i?ctx.lineTo(x,y):ctx.moveTo(x,y);ctx.fillStyle="#0e5c46";ctx.fillText(e.weight+"",x-10,y-8)});
 ctx.stroke();ctx.fillStyle="#5b7a6e";ctx.fillText(pts[0].date,40,c.height-8);ctx.fillText(pts[pts.length-1].date,c.width-110,c.height-8);
}
function num(id){var v=$(id).value.trim();return v===""?null:parseFloat(v)}
$("logBtn").addEventListener("click",function(){
 var date=$("date").value||new Date().toISOString().slice(0,10);
 var e={date:date,weight:num("weight"),height:num("height"),water:num("water"),sleep:num("sleep"),steps:num("steps")};
 if([e.weight,e.water,e.sleep,e.steps].every(function(v){return v==null})){$("err").textContent="Enter at least one of weight, water, sleep or steps.";return}
 if(e.weight!=null&&(isNaN(e.weight)||e.weight<20||e.weight>400)){$("err").textContent="Weight must be between 20 and 400 kg.";return}
 if(e.height!=null&&(isNaN(e.height)||e.height<80||e.height>250)){$("err").textContent="Height must be between 80 and 250 cm.";return}
 if(e.water!=null&&(isNaN(e.water)||e.water<0||e.water>30)){$("err").textContent="Water must be between 0 and 30 glasses.";return}
 if(e.sleep!=null&&(isNaN(e.sleep)||e.sleep<0||e.sleep>24)){$("err").textContent="Sleep must be between 0 and 24 hours.";return}
 if(e.steps!=null&&(isNaN(e.steps)||e.steps<0||e.steps>100000)){$("err").textContent="Steps must be between 0 and 100,000.";return}
 if(e.height==null&&latest()&&latest().height!=null)e.height=latest().height;
 state.entries=state.entries.filter(function(x){return x.date!==date}).concat(e);
 state.entries.sort(function(a,b){return a.date<b.date?-1:1});
 $("err").innerHTML='<span class="ok">Saved entry for '+date+".</span>";save();render();
});
$("goalBtn").addEventListener("click",function(){
 var w=parseFloat($("gWater").value),s=parseFloat($("gSleep").value),st=parseFloat($("gSteps").value);
 if([w,s,st].some(function(v){return isNaN(v)||v<=0})){$("err").textContent="Goals must be positive numbers.";return}
 state.goals={water:w,sleep:s,steps:st};$("err").innerHTML='<span class="ok">Goals saved.</span>';save();render();
});
$("clearBtn").addEventListener("click",function(){state={entries:[],goals:{water:8,sleep:8,steps:10000}};save();render()});
try{$("date").value=new Date().toISOString().slice(0,10)}catch(e){}
render();
