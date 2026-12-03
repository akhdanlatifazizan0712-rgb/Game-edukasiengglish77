const bank = {
  easy: [
    {q:"What is the meaning of 'Apple'?",a:["Apel","Jeruk","Mangga","Pisang"],c:0,e:"Apple berarti apel."},
    {q:"She ... a student.",a:["am","is","are","be"],c:1,e:"She menggunakan to be 'is'."},
    {q:"What is the opposite of 'Big'?",a:["Tall","Small","Long","Wide"],c:1,e:"Small berarti kecil, lawan kata Big."},
    {q:"What is the plural of 'Book'?",a:["Bookes","Books","Bookies","Book"],c:1,e:"Kata book ditambah -s menjadi books."},
    {q:"I ... football every Sunday.",a:["plays","playing","play","played"],c:2,e:"Subjek I menggunakan kata kerja dasar play."},
    {q:"What color is the sky on a clear day?",a:["Green","Blue","Red","Black"],c:1,e:"Langit cerah biasanya berwarna biru."},
    {q:"What is the meaning of 'Beautiful'?",a:["Jelek","Cantik","Marah","Sedih"],c:1,e:"Beautiful berarti cantik atau indah."},
    {q:"They ... my friends.",a:["is","am","are","be"],c:2,e:"They menggunakan to be 'are'."},
    {q:"What is the opposite of 'Hot'?",a:["Warm","Cold","Cooler","Heat"],c:1,e:"Cold berarti dingin, lawan kata hot."},
    {q:"Which one is a fruit?",a:["Carrot","Potato","Mango","Onion"],c:2,e:"Mango atau mangga adalah buah."},
    {q:"My mother ... cooking now.",a:["is","are","am","be"],c:0,e:"My mother adalah she, jadi menggunakan is."},
    {q:"What is the English of 'Kucing'?",a:["Dog","Bird","Cat","Fish"],c:2,e:"Kucing dalam bahasa Inggris adalah cat."},
    {q:"We ... English at school.",a:["studies","studying","study","studied"],c:2,e:"We menggunakan kata kerja dasar study."},
    {q:"What is the opposite of 'Happy'?",a:["Glad","Sad","Funny","Kind"],c:1,e:"Sad berarti sedih."},
    {q:"How many days are there in a week?",a:["Five","Six","Seven","Eight"],c:2,e:"Satu minggu terdiri dari tujuh hari."},
    {q:"What is the past form of 'Go'?",a:["Goed","Going","Gone","Went"],c:3,e:"Bentuk lampau go adalah went."},
    {q:"He ... to school every day.",a:["go","goes","going","gone"],c:1,e:"He menggunakan kata kerja dengan tambahan -s/-es."},
    {q:"What is the meaning of 'Teacher'?",a:["Dokter","Guru","Petani","Polisi"],c:1,e:"Teacher berarti guru."},
    {q:"Which one is an animal?",a:["Table","Chair","Elephant","Pencil"],c:2,e:"Elephant adalah gajah, termasuk hewan."},
    {q:"What is the opposite of 'Fast'?",a:["Quick","Slow","Speed","Rapid"],c:1,e:"Slow berarti lambat."}
  ],
  medium: [
    {q:"She has lived here ... 2020.",a:["for","since","during","at"],c:1,e:"Since digunakan untuk titik awal waktu."},
    {q:"If I ... rich, I would travel.",a:["am","was","were","be"],c:2,e:"Conditional type 2 menggunakan 'were' dalam bentuk formal."},
    {q:"The book ... by my sister yesterday.",a:["writes","wrote","was written","is writing"],c:2,e:"Passive voice past menggunakan was/were + V3."},
    {q:"Choose the correct sentence.",a:["He don't like tea.","He doesn't likes tea.","He doesn't like tea.","He not like tea."],c:2,e:"Doesn't diikuti kata kerja bentuk dasar."},
    {q:"What is the synonym of 'Brave'?",a:["Cowardly","Courageous","Weak","Lazy"],c:1,e:"Courageous berarti berani."},
    {q:"I have ... finished my homework.",a:["yet","already","still","ever"],c:1,e:"Already berarti sudah."},
    {q:"She is interested ... learning English.",a:["on","at","in","for"],c:2,e:"Ungkapan yang benar adalah interested in."},
    {q:"Neither John nor his friends ... coming.",a:["is","are","am","be"],c:1,e:"Kata kerja mengikuti subjek terdekat, yaitu friends."},
    {q:"What is the past participle of 'Choose'?",a:["Choosed","Choosing","Chosen","Chose"],c:2,e:"V3 dari choose adalah chosen."},
    {q:"The opposite of 'Generous' is ...",a:["Kind","Selfish","Helpful","Friendly"],c:1,e:"Selfish berarti egois, lawan dari generous."},
    {q:"I wish I ... speak Japanese.",a:["can","could","will","must"],c:1,e:"Could digunakan untuk harapan atau kemampuan dalam wish."},
    {q:"This is the ... movie I have ever seen.",a:["good","better","best","well"],c:2,e:"Best adalah bentuk superlative dari good."},
    {q:"He apologized ... being late.",a:["to","for","at","with"],c:1,e:"Apologize for berarti meminta maaf atas sesuatu."},
    {q:"By the time we arrived, the train ...",a:["leaves","left","had left","has leave"],c:2,e:"Past perfect menunjukkan kejadian yang lebih dulu selesai."},
    {q:"What does 'Reliable' mean?",a:["Dapat dipercaya","Mudah marah","Tidak sabar","Berbahaya"],c:0,e:"Reliable berarti dapat dipercaya."},
    {q:"She speaks English ... than her brother.",a:["fluent","more fluently","most fluent","fluency"],c:1,e:"Perbandingan adverb menggunakan more fluently."},
    {q:"There isn't ... milk left.",a:["many","few","much","several"],c:2,e:"Milk tidak dapat dihitung, gunakan much."},
    {q:"I look forward to ... you.",a:["see","seeing","saw","seen"],c:1,e:"Look forward to diikuti gerund (verb-ing)."},
    {q:"The teacher asked me ... quiet.",a:["be","being","to be","been"],c:2,e:"Ask someone diikuti to + verb."},
    {q:"What is the synonym of 'Ancient'?",a:["Modern","Old","New","Recent"],c:1,e:"Ancient berarti kuno atau sangat tua."}
  ],
  hard: [
    {q:"Had I known earlier, I ... helped you.",a:["will have","would have","would","had"],c:1,e:"Inverted conditional type 3 menggunakan would have + V3."},
    {q:"The proposal was rejected, ... surprised everyone.",a:["that","what","which","who"],c:2,e:"Which dapat merujuk pada seluruh klausa sebelumnya."},
    {q:"She insisted that he ... immediately.",a:["leaves","left","leave","leaving"],c:2,e:"Setelah insist that, subjunctive menggunakan verb dasar."},
    {q:"No sooner ... arrived than it started raining.",a:["we had","had we","we have","did we"],c:1,e:"No sooner diikuti inversi: had + subject + V3."},
    {q:"What does 'Meticulous' mean?",a:["Careless","Very careful","Confused","Impatient"],c:1,e:"Meticulous berarti sangat teliti."},
    {q:"The results were ... different from expected.",a:["widely","highly","greatly","vastly"],c:3,e:"Vastly different adalah ungkapan yang tepat."},
    {q:"He denied ... the confidential document.",a:["to leak","leak","leaking","leaked"],c:2,e:"Deny diikuti gerund (verb-ing)."},
    {q:"Were it not for your help, I ... failed.",a:["will","would","would have","had"],c:2,e:"Were it not for dapat menyatakan kondisi hipotetis masa lalu."},
    {q:"The manager, along with his assistants, ... attending.",a:["are","were","is","have"],c:2,e:"Subjek utamanya manager, bentuk tunggal."},
    {q:"What is the meaning of 'Ambiguous'?",a:["Clear","Having multiple meanings","Accurate","Simple"],c:1,e:"Ambiguous berarti memiliki lebih dari satu kemungkinan makna."},
    {q:"Scarcely had she spoken ... the phone rang.",a:["than","then","when","while"],c:2,e:"Pasangan yang benar adalah scarcely ... when."},
    {q:"I would rather you ... here tomorrow.",a:["come","came","will come","coming"],c:1,e:"Would rather + subject biasanya diikuti past tense untuk harapan."},
    {q:"The issue needs ... carefully.",a:["to examine","examining","examined","examine"],c:1,e:"Need + gerund dapat bermakna perlu untuk dikerjakan."},
    {q:"He is not accustomed to ... early.",a:["wake","waking","woke","wakes"],c:1,e:"Accustomed to diikuti gerund."},
    {q:"What is the synonym of 'Obsolete'?",a:["Useful","Outdated","Current","Modern"],c:1,e:"Obsolete berarti sudah usang atau tidak digunakan lagi."},
    {q:"Little ... that he was being watched.",a:["he knew","did he know","he knows","does he knew"],c:1,e:"Little di awal kalimat memerlukan inversi."},
    {q:"The evidence was insufficient to ... his claim.",a:["substantiate","speculate","contradict","withdraw"],c:0,e:"Substantiate berarti memberikan bukti untuk mendukung klaim."},
    {q:"If only I ... more attention in class.",a:["pay","paid","had paid","have paid"],c:2,e:"Had paid menunjukkan penyesalan tentang masa lalu."},
    {q:"The committee has yet to ... a decision.",a:["do","make","take","give"],c:1,e:"Ungkapan yang benar adalah make a decision."},
    {q:"Not until midnight ... the work completed.",a:["was","were","did","has"],c:0,e:"Not until di awal kalimat memerlukan inversi; work adalah tunggal."}
  ]
};

let questions=[];let current=0;let timeLeft=30;let timer=null;let responses=[];let lifelines={};
function showScreen(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));document.getElementById(id).classList.add('active');clearInterval(timer);window.scrollTo({top:0,behavior:'smooth'});}
function showHome(){showScreen('home')}
function showLevels(){showScreen('levels')}
function showGuide(){showScreen('guide')}
function startGame(level){questions=bank[level];current=0;responses=[];lifelines={fifty:false,audience:false,skip:false};['fifty','audience','skip'].forEach(id=>document.getElementById(id).disabled=false);document.getElementById('level-label').textContent=level.toUpperCase()+' MODE';showScreen('game');loadQuestion()}
function loadQuestion(){clearInterval(timer);const q=questions[current];document.getElementById('question-number').textContent=`QUESTION ${String(current+1).padStart(2,'0')}/20`;document.getElementById('question-text').textContent=q.q;document.getElementById('progress').style.width=((current+1)/20*100)+'%';document.getElementById('progress-label').textContent=`${String(current+1).padStart(2,'0')} / 20`;document.getElementById('audience-result').textContent='';const answers=document.getElementById('answers');answers.innerHTML='';['A','B','C','D'].forEach((letter,index)=>{const btn=document.createElement('button');btn.className='answer';const mark=document.createElement('span');mark.className='letter';mark.textContent=letter;const label=document.createElement('span');label.textContent=q.a[index];btn.append(mark,label);btn.onclick=()=>selectAnswer(index);answers.appendChild(btn)});startTimer()}
function startTimer(){timeLeft=30;const el=document.getElementById('timer');el.textContent=timeLeft;el.classList.remove('warning');timer=setInterval(()=>{timeLeft--;el.textContent=timeLeft;if(timeLeft<=10)el.classList.add('warning');if(timeLeft<=0){clearInterval(timer);responses[current]=null;nextQuestion()}},1000)}
function selectAnswer(index){if(responses[current]!==undefined)return;clearInterval(timer);responses[current]=index;document.querySelectorAll('.answer').forEach(btn=>btn.disabled=true);setTimeout(nextQuestion,350)}
function nextQuestion(){current++;if(current>=questions.length)endGame();else loadQuestion()}
function useFifty(){if(lifelines.fifty||responses[current]!==undefined)return;lifelines.fifty=true;document.getElementById('fifty').disabled=true;const correct=questions[current].c;const wrong=[0,1,2,3].filter(i=>i!==correct);wrong.slice(0,2).forEach(i=>{const btn=document.querySelectorAll('.answer')[i];btn.classList.add('hidden-answer');btn.disabled=true})}
function useAudience(){if(lifelines.audience||responses[current]!==undefined)return;lifelines.audience=true;document.getElementById('audience').disabled=true;const correct=questions[current].c;const percentages=[15,15,15,15];percentages[correct]=55;document.getElementById('audience-result').textContent='AUDIENCE VOTE: '+percentages.map((v,i)=>String.fromCharCode(65+i)+' '+v+'%').join(' • ')}
function useSkip(){if(lifelines.skip||responses[current]!==undefined)return;lifelines.skip=true;document.getElementById('skip').disabled=true;clearInterval(timer);responses[current]=null;nextQuestion()}
function quitGame(){if(confirm('Are you sure you want to quit this game?'))showLevels()}
function endGame(){clearInterval(timer);let correct=0;responses.forEach((answer,index)=>{if(answer===questions[index].c)correct++});const wrong=questions.length-correct;const percentage=Math.round(correct/questions.length*100);document.getElementById('final-score').textContent=percentage+'%';document.getElementById('correct-count').textContent=correct;document.getElementById('wrong-count').textContent=wrong;document.getElementById('total-count').textContent=questions.length;let message='Keep Practicing!';if(percentage>=90)message='Outstanding! English Master!';else if(percentage>=75)message='Excellent Work!';else if(percentage>=60)message='Great Job!';else if(percentage>=40)message='Good Effort!';document.getElementById('result-message').textContent=message;const review=document.getElementById('review');review.innerHTML='';questions.forEach((q,index)=>{const answer=responses[index];const isCorrect=answer===q.c;const item=document.createElement('article');item.className='review-item '+(isCorrect?'review-good':'review-bad');const status=document.createElement('div');status.className='review-status';status.textContent=isCorrect?'✓ CORRECT':'✕ INCORRECT';const heading=document.createElement('h3');heading.textContent=(index+1)+'. '+q.q;const your=document.createElement('p');your.textContent='Your answer: '+(answer===null||answer===undefined?'Not answered':q.a[answer]);const right=document.createElement('p');right.textContent='Correct answer: '+q.a[q.c];const rightStrong=document.createElement('strong');rightStrong.textContent=q.a[q.c];right.textContent='Correct answer: ';right.append(rightStrong);const explanation=document.createElement('p');explanation.textContent='Explanation: '+q.e;item.append(status,heading,your,right,explanation);review.appendChild(item)});showScreen('result')}
