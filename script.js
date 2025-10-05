// -------------------- Global Variables --------------------
let currentUser = null;
let currentRole = null;

// -------------------- Auth --------------------
function toggleAuth(screen){
    if(screen==='signup'){
        showPage('signupPage');
    } else {
        showPage('loginPage');
    }
}

function login(){
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    if(email && password){
        currentUser = {email: email, name: "John Doe"}; // Dummy login
        currentRole = 'student';
        showPage('homePage');
    } else {
        alert("Enter Email and Password");
    }
}

function signup(){
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const password = document.getElementById('signupPassword').value;
    if(name && email && password){
        currentUser = {email: email, name: name};
        currentRole = document.getElementById('signupRole').value;
        showPage('homePage');
    } else {
        alert("Fill all details");
    }
}

function logout(){
    currentUser = null;
    currentRole = null;
    showPage('loginPage');
}

// -------------------- Navigation --------------------
function showPage(pageId){
    document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// -------------------- Career Guidance --------------------
const careerQuizQuestions = [
    {q:"Do you like solving problems?", options:["Yes","No"], scores:[2,0]},
    {q:"Do you enjoy coding?", options:["Yes","No"], scores:[2,0]},
    {q:"Do you prefer creative work?", options:["Yes","No"], scores:[1,1]},
    {q:"Are you good at mathematics?", options:["Yes","No"], scores:[2,0]},
    {q:"Do you like working with data?", options:["Yes","No"], scores:[2,0]}
];

let quizIndex = 0;
let quizScore = 0;

function startCareerQuiz(){
    quizIndex = 0;
    quizScore = 0;
    showPage('careerQuizPage');
    showQuizQuestion();
}

function showQuizQuestion(){
    if(quizIndex < careerQuizQuestions.length){
        const qObj = careerQuizQuestions[quizIndex];
        let html = `<h3>${qObj.q}</h3>`;
        qObj.options.forEach((opt,i)=>{
            html += `<button class="glass-card" onclick="answerQuiz(${i})">${opt}</button>`;
        });
        document.getElementById('quizContent').innerHTML = html;
    } else {
        showAISuggestions();
    }
}

function answerQuiz(optIndex){
    quizScore += careerQuizQuestions[quizIndex].scores[optIndex];
    quizIndex++;
    showQuizQuestion();
}

function showAISuggestions(){
    let suggestedCourses = [];
    if(quizScore >= 7){
        suggestedCourses = ["Computer Science","Data Science","AI & ML"];
    } else if(quizScore >= 4){
        suggestedCourses = ["Business","Design","Economics"];
    } else {
        suggestedCourses = ["Arts","Literature","Education"];
    }
    let html = `<h3>AI Suggested Courses:</h3>`;
    suggestedCourses.forEach(c=>{
        html += `<button class="glass-card" onclick="showGovtColleges('${c}')">${c}</button>`;
    });
    html += `<button class="back-btn" onclick="startCareerQuiz()">Retake Quiz</button>`;
    document.getElementById('quizContent').innerHTML = html;
}

// -------------------- Government College Details --------------------
const dummyColleges = {
    "Computer Science":[
        {name:"IIT Delhi", cutoff:"98%", pdf:"https://iitd.ac.in/admission.pdf"},
        {name:"NIT Trichy", cutoff:"95%", pdf:"https://nitt.edu/admission.pdf"}
    ],
    "Data Science":[
        {name:"IISc Bangalore", cutoff:"97%", pdf:"https://iisc.ac.in/admission.pdf"},
        {name:"BITS Pilani", cutoff:"96%", pdf:"https://bits-pilani.ac.in/admission.pdf"}
    ],
    "AI & ML":[
        {name:"IIT Bombay", cutoff:"99%", pdf:"https://iitb.ac.in/admission.pdf"},
        {name:"IIIT Hyderabad", cutoff:"95%", pdf:"https://iiit.ac.in/admission.pdf"}
    ],
    "Business":[
        {name:"IIM Ahmedabad", cutoff:"90%", pdf:"https://iimahd.ac.in/admission.pdf"},
        {name:"IIM Bangalore", cutoff:"91%", pdf:"https://iimb.ac.in/admission.pdf"}
    ],
    "Design":[
        {name:"NID Ahmedabad", cutoff:"85%", pdf:"https://nid.edu/admission.pdf"}
    ],
    "Economics":[
        {name:"Delhi School of Economics", cutoff:"88%", pdf:"https://dse.ac.in/admission.pdf"}
    ],
    "Arts":[
        {name:"JNU", cutoff:"75%", pdf:"https://jnu.ac.in/admission.pdf"}
    ],
    "Literature":[
        {name:"St. Stephens College", cutoff:"80%", pdf:"https://ststephens.edu/admission.pdf"}
    ],
    "Education":[
        {name:"TISS Mumbai", cutoff:"78%", pdf:"https://tiss.edu/admission.pdf"}
    ]
};

function showGovtColleges(course){
    const colleges = dummyColleges[course] || [];
    let html = `<h3>Colleges offering ${course}:</h3>`;
    colleges.forEach(c=>{
        html += `<div class="glass-card">
                    <h4>${c.name}</h4>
                    <p>Cutoff: ${c.cutoff}</p>
                    <a href="${c.pdf}" target="_blank">View Official PDF</a>
                 </div>`;
    });
    html += `<button class="back-btn" onclick="showAISuggestions()">Back</button>`;
    document.getElementById('quizContent').innerHTML = html;
}

// -------------------- Interview Prep --------------------
const interviewOptions = [
    {name:"Aptitude", desc:"Practice aptitude questions."},
    {name:"Coding", desc:"Practice coding questions/problems."},
    {name:"Interview - Simple Mode", desc:"Voice interview practice."},
    {name:"Interview - VR Mode", desc:"Simulated VR interview."},
    {name:"Daily Test", desc:"Aptitude + Coding."},
    {name:"Weekly Test", desc:"Aptitude + Coding + Interview."}
];

function showInterviewPrep(){
    showPage('interviewPage');
    let html = `<h2>Interview Prep</h2>`;
    interviewOptions.forEach(opt=>{
        html += `<button class="glass-card" onclick="alert('${opt.desc}')">${opt.name}</button>`;
    });
    html += `<button class="back-btn" onclick="showPage('homePage')">Back</button>`;
    document.getElementById('interviewContent').innerHTML = html;
}

// -------------------- Competitions --------------------
const dummyCompetitions = [
    {title:"Hackathon 2025", desc:"National-level coding hackathon.", link:"#"},
    {title:"Math Olympiad", desc:"Compete in advanced mathematics.", link:"#"},
    {title:"AI Challenge", desc:"Test AI & ML skills.", link:"#"}
];

function showCompetitions(){
    showPage('competitionsPage');
    let html = "";
    dummyCompetitions.forEach(c=>{
        html += `<div class="glass-card">
                    <h3>${c.title}</h3>
                    <p>${c.desc}</p>
                    <a href="${c.link}" target="_blank">Participate</a>
                 </div>`;
    });
    html += `<button class="back-btn" onclick="showPage('homePage')">Back</button>`;
    document.getElementById('competitionsContent').innerHTML = html;
}

// -------------------- Mentorship --------------------
const dummyMentors = [
    {name:"Alice", expertise:"Data Science"},
    {name:"Bob", expertise:"Web Development"},
    {name:"Charlie", expertise:"Business Management"}
];

function showMentors(){
    showPage('mentorshipPage');
    let html = "";
    dummyMentors.forEach(m=>{
        html += `<div class="glass-card">
                    <h4>${m.name}</h4>
                    <p>Expertise: ${m.expertise}</p>
                    <button onclick="alert('Request Sent to ${m.name}')">Request Mentorship</button>
                 </div>`;
    });
    html += `<button class="back-btn" onclick="showPage('homePage')">Back</button>`;
    document.getElementById('mentorshipContent').innerHTML = html;
}

// -------------------- AI Assistant --------------------
const dummyAIResponses = [
    {q:"Which career is best for me?", a:"It depends on your skills and interests. Take the career quiz to get personalized suggestions."},
    {q:"Suggest top colleges for CS", a:"IITs, NITs, IIITs are top colleges for Computer Science."}
];

function sendMessage(){
    const input = document.getElementById('chatInput').value;
    if(!input) return;
    const chatLog = document.getElementById('chatLog');
    chatLog.innerHTML += `<p><b>You:</b> ${input}</p>`;
    let response = "Sorry, I didn't understand.";
    dummyAIResponses.forEach(r=>{
        if(input.toLowerCase().includes(r.q.toLowerCase().split(" ")[0])){
            response = r.a;
        }
    });
    chatLog.innerHTML += `<p><b>EduPath AI:</b> ${response}</p>`;
    document.getElementById('chatInput').value="";
}

// -------------------- Settings --------------------
let darkMode=false;
function toggleTheme(){
    darkMode=!darkMode;
    if(darkMode){
        document.body.style.background='linear-gradient(135deg,#222,#444)';
        document.body.style.color='#eee';
    } else {
        document.body.style.background='linear-gradient(135deg,#FFDEE9,#B5FFFC)';
        document.body.style.color='#222';
    }
}
