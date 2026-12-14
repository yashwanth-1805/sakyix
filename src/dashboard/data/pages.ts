// SAMPLE DATA ONLY — replace these records with API data during integration.
export const students = [
  ["Aditi Sharma","AIIMS Delhi","MBBS","Medicine","3rd Year","Delhi","Clinical Research","Cardiology"],
  ["Arjun Kapoor","IIT Bombay","B.Tech","Computer Science","4th Year","Mumbai","Machine Learning","Startups"],
  ["Meera Iyer","BITS Pilani","B.E.","Electronics","2nd Year","Pilani","Robotics","IoT"],
  ["Rahul Verma","RV College of Engineering","B.E.","Information Science","3rd Year","Bengaluru","React","Open Source"],
  ["Nisha Patel","AIIMS Jodhpur","MBBS","Medicine","4th Year","Jodhpur","Public Health","Research"],
  ["Karan Singh","IIT Bombay","M.Tech","Data Science","1st Year","Mumbai","Python","AI"],
  ["Sanya Gupta","BITS Pilani","B.Pharm","Pharmacy","3rd Year","Pilani","Biotech","Research"],
  ["Dev Menon","RV College of Engineering","B.E.","Mechanical","4th Year","Bengaluru","CAD","Motorsport"],
  ["Ishita Rao","AIIMS Bhopal","MBBS","Medicine","2nd Year","Bhopal","Anatomy","Neurology"],
  ["Vikram Joshi","IIT Delhi","B.Tech","Electrical","3rd Year","Delhi","Embedded Systems","Robotics"],
  ["Pooja Nair","Christ University","BBA","Management","2nd Year","Bengaluru","Marketing","Product"],
  ["Neel Das","IISc Bengaluru","M.Sc.","Research","1st Year","Bengaluru","Data Analysis","Climate"],
].map((s, i) => ({ id: i+1, name:s[0], college:s[1], course:s[2], department:s[3], year:s[4], location:s[5], skill:s[6], interest:s[7], initials:s[0].split(" ").map(x=>x[0]).join(""), bio:`${s[3]} student exploring ${s[6]} and looking to collaborate with peers.` }))

export const colleges = [
  ["AIIMS Delhi","Delhi","Medical",1],["IIT Bombay","Mumbai","Engineering",1],["BITS Pilani","Pilani","Engineering",3],
  ["RV College of Engineering","Bengaluru","Engineering",7],["IIM Ahmedabad","Ahmedabad","Management",1],["Delhi University","Delhi","University",2],
  ["AIIMS Jodhpur","Jodhpur","Medical",8],["IIT Delhi","Delhi","Engineering",2],["Christ University","Bengaluru","University",9],
  ["IIM Bangalore","Bengaluru","Management",2],["AIIMS Bhopal","Bhopal","Medical",12],["IISc Bengaluru","Bengaluru","University",1],
].map((c,i)=>({id:i+1,name:c[0] as string,city:c[1] as string,type:c[2] as string,rank:c[3] as number,students:1280-i*47,mentors:92-i*3,rating:(4.9-i*.04).toFixed(1)}))

export const people = ["Ananya Iyer","Dr. Kabir Anand","Rohan Malhotra","Sneha Rao","Neha Verma","Rahul Menon","Priya Shah","Arvind Kumar","Maya Thomas"]
export const postTitles = ["How I built a practical study plan for this semester","Resources that made a difficult subject easier","Looking for collaborators on a student-led project","What I learned from my first research experience","A simple framework for preparing for placements"]
export const conversations = ["Ananya Iyer","Dr. Kabir Anand","Rohan Malhotra","NEET PG Study Circle","Sneha Rao"]
export const groups = ["DSA Accountability Circle","NEET PG 2026","AI Research Reading Club","Electronics Project Lab","Study Abroad Cohort","GATE Preparation"]
export const events = ["Building a Career in Applied AI","Clinical Research: Getting Started","Cracking Product Interviews","Study Abroad Application Clinic","Research Paper Writing Workshop","Campus Founder Stories"]
export const faqs = [
  ["How do I verify my student profile?","Upload a valid college ID from My Profile. Verification usually completes within two working days."],
  ["Who can message me?","You control this in Settings under Privacy. By default, only your connections can send direct messages."],
  ["How do mentor sessions work?","Choose an available date and time, add your topic, pay, and confirm. The session appears on your dashboard."],
  ["Can I join more than one study group?","Yes. You can join any number of public groups and request access to private groups."],
  ["How do I report inappropriate content?","Use the report action on a post or contact Support with the relevant details."],
]
