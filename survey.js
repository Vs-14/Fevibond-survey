// One source for the field survey and the wireframe guide.
// Candidate labels only. Validate local ranges before interviewing.
const NONE = "None of these", unsure = "Not sure";
const BRANDS = ["Fevibond","Fevicol","Fevikwik","Dendrite","Araldite","Camlin","UHU","Loctite"];
const SCENES = [
  ["S1","Repair","The sole of your everyday shoe is coming loose. What would you do?",["Take it to a cobbler","Replace the shoes","Leave it for now"],["Fevibond","Dendrite","Fevikwik","Loctite","Local rubber adhesive"]],
  ["S2","Make","You’re making a model. How would you attach paper panels to cardboard?",["Use tape","Use staples","Fold or slot the pieces together"],["Fevibond","Fevicol","Camlin","UHU","Generic glue stick"]],
  ["S3","Decorate","You’re decorating a storage box. How would you attach a fabric ribbon?",["Tie it around the box","Use double-sided tape","Decorate another way"],["Fevibond","Fevicol","Dendrite","UHU","Hot glue"]]
];
const jobs=["Make a model or project","Art or craft","Decorate or customise","Build or assemble something","Repair something","Other",unsure];
const materials=["Paper or cardboard","Wood or laminate","Leather or rexine","Fabric","Rubber","Plastic","Metal","Glass or ceramic","Other",unsure];
const reasons=["Works on the material","Strong hold","Clean finish","Quick drying","Easy to use","Price","Availability","Recommended to me","Familiar product","Someone else chose","Other",unsure];
const outlets=["Stationery shop","Hardware shop","Craft shop","General store","Supermarket","Online","Other",unsure];
const uses=a=>a.U01==="Yes";
const aware=a=>a.F01?.includes("Fevibond");
const recent="In the past 12 months",past="More than 12 months ago",never="Never";
const tried=a=>[recent,past].includes(a.F02);
const known=a=>aware(a)||tried(a);
const attempted=a=>["For that project","For another occasion","Yes"].includes(a.B01);
const storeVisit=a=>attempted(a)&&outlets.slice(0,5).includes(a.B02);
const bought=a=>["Bought the planned brand","Bought another brand","Bought glue"].includes(a.B09);
const advice=a=>["Confirmed my choice","Changed my choice","Chose for me","Suggested something I declined"].includes(a.B07);
const tileIds="F09 L01 L02 P04 P05 B02 F01 F10 X04 T02 T07 T11".split(" ");
const tiled=q=>q.type==="scene"||q.shelf||tileIds.includes(q.id);
const multi={hint:"Choose all that apply."};
const Q=(id,sec,text,options,extra={})=>({id,sec,text,options,type:options?"single":"text",optional:!options,...extra});
const M=(id,sec,text,options,extra={})=>Q(id,sec,text,options,{type:"multi",...multi,...extra});
const when=(gate,show)=>({gate,show});
const project=when("U01 · Used glue in the past year",uses);
const trip=when("B01 · Tried to buy glue",attempted);
const purchase=when("B09 · Bought glue",bought);
const user=when("F02 · Has used Fevibond",tried);
const informed=when("F01 or F02 · Recognised or used Fevibond",known);
const stock=a=>["In stock","Temporarily out"].includes(a.T02);
const retailerQuestions=[
 Q("T01","retail","What kind of shop do you work in?",outlets.slice(0,5).concat("Other")),
 Q("T02","retail","Is Fevibond on your shelf today?",["In stock","Temporarily out","Stopped stocking","Never stocked",unsure]),
 Q("T03","retail","Why don’t you stock it?",["Low demand","Low margin","Supply problems","No shelf space","Unfamiliar with it","Other",unsure],when("T02 · Stopped or never stocked",a=>["Stopped stocking","Never stocked"].includes(a.T02))),
 Q("T04","retail","In the last 30 days, how many customers asked for Fevibond by name?",["None","1–5","6–15","16 or more",unsure]),
 M("T05","retail","What did those customers want to do?",jobs,when("T04 · At least one request",a=>["1–5","6–15","16 or more"].includes(a.T04))),
 Q("T06","retail","How often did you run out of Fevibond in the last 30 days?",["Never","Once","More than once",unsure],when("T02 · Normally stocked",stock)),
 Q("T07","retail","Think of the last customer who wanted glue. What were they doing?",jobs.concat("No customer comes to mind")),
 Q("T11","retail","What did this customer ask for?",["A specific brand","A type of glue","Help choosing",unsure],when("T07 · Recalls a customer",a=>!!a.T07&&a.T07!=="No customer comes to mind")),
 Q("T12","retail","Which brand did they request?",null,when("T11 · Specific brand requested",a=>a.T11==="A specific brand")),
 Q("T13","retail","What did you recommend?",null,{...when("T11 · Customer recalled",a=>!!a.T11),hint:"Enter the product or advice. Leave blank if none."}),
 Q("T08","retail","Why did you recommend it?",["Material suitability","Customer budget","In stock","Margin","Customer feedback","Habit","Other",unsure],when("T13 · Recommendation given",a=>!!a.T13)),
 Q("T14","retail","What happened on that visit?",["Bought glue","Bought a different solution","Left without buying",unsure],when("T11 · Customer recalled",a=>!!a.T11)),
 Q("T15","retail","Which product did they buy?",null,when("T14 · Made a purchase",a=>a.T14?.startsWith("Bought"))),
 Q("T09","retail","When Fevibond is unavailable, what do customers usually do?",null,{hint:"Mention a replacement by name if you can. Skip if you haven’t seen this."}),
 Q("T10","retail","What would most help you sell Fevibond?",["Customer demand","More reliable supply","Higher margin","Smaller packs","Counter display","Application demonstration","Nothing","Other",unsure])
];
function storyChoice(a){
 const id={"Shoe sole":"S1","Scrapbook":"S2","Paper model":"S2","Decorating a box":"S3"}[a.S04];
 return id && (a[id+"p"]||a[id]);
}
function questionnaire(retail,order=SCENES.map(x=>x[0])){
 if(retail)return retailerQuestions;
 return [
 Q("D00","about","What connects you to Jamshedpur?",["I live here","I study here","I live and study here","I work here only","Visiting or other"]),
 Q("D01","about","Which age group do you belong to?",["Below 13","13–17","18–24","25–34","35–44","45–54","55–64","65 and above"]),
 Q("R01","recall","When you think of glue or adhesives, which one brand comes to mind first?",null,{hint:"Leave blank if none comes to mind."}),
 Q("R02","recall","What other adhesive brands come to mind?",null,when("R01 · Named a first brand",a=>!!a.R01)),
 Q("U01","habits","Have you personally used glue in the past 12 months?",["Yes","No",unsure]),
 Q("U05","habits","How did you handle the last job that might have needed glue?",["Used tape or fasteners","Asked someone else","Replaced the item","Left it undone","No such job","Other",unsure],when("U01 · No confirmed recent use",a=>!uses(a))),
 Q("L01","memory","The last time you used glue, what were you trying to do?",jobs,project),
 Q("L06","memory","What were you working on?",["Footwear","Bag or accessory","Furniture","Home décor","Model or display","Stationery or gift","Other household item","Other",unsure],project),
 M("L02","memory","Which materials were you joining?",materials,project),
 Q("L03","memory","Which glue did you actually use?",null,{...project,hint:"Name the brand or type, including loose glue. Skip if you don’t remember."}),
 Q("L07","memory","Who chose the glue for that job?",["I did","We chose together","Family or friend","Employer or teacher","Shopkeeper","Someone else",unsure],project),
 Q("L08","memory","What else did you seriously consider for the same job?",null,{...when("L07 · Involved in choosing",a=>["I did","We chose together"].includes(a.L07)),hint:"A product or another method. Type “none” if there was no alternative."}),
 Q("L04","memory","What was the biggest reason for choosing that glue?",reasons,{...project,random:9}),
 Q("L05","memory","How did the job turn out?",["Still holding","Came apart later","Didn’t stick","Too soon to tell",unsure],project),
 Q("B01","shop","In the past year, did you personally try to buy glue, even if you left without it?",null,{optional:false,type:"single",optionsFn:a=>uses(a)?["For that project","For another occasion","No",unsure]:["Yes","No",unsure],hint:"Think about that project first. Otherwise use your most recent attempt."}),
 Q("B02","shop","Where did you try to buy it?",outlets,trip),
 Q("B00","shop","Did you have a brand in mind before you looked?",["Yes","No",unsure],trip),
 Q("B06","shop","Which brand did you want?",null,when("B00 · Had a brand in mind",a=>a.B00==="Yes")),
 Q("B05","shop","Was that brand available?",["Yes","No",unsure],when("B00 · Had a brand in mind",a=>a.B00==="Yes")),
 Q("B07","shop","What part did the shopkeeper play?",null,{...when("B02 · Physical shop",storeVisit),type:"single",optional:false,optionsFn:a=>["No advice",...(a.B00==="No"?[]:["Confirmed my choice","Changed my choice"]),"Chose for me","Suggested something I declined",unsure]}),
 Q("B08","shop","Which brand did the shopkeeper suggest?",null,when("B07 · Advice recalled",advice)),
 Q("B09","shop","What happened on that visit?",null,{...trip,type:"single",optional:false,optionsFn:a=>[...(a.B05==="Yes"||a.B05===unsure?["Bought the planned brand"]:[]),...(a.B00!=="Yes"?["Bought glue"]:["Bought another brand"]),"Bought a different solution","Left without buying",unsure]}),
 Q("B03","shop","What did you actually buy?",null,when("B09 · Product name needed for this purchase",a=>["Bought another brand","Bought glue","Bought a different solution"].includes(a.B09)||(a.B09==="Bought the planned brand"&&!a.B06))),
 Q("B10","shop","What most influenced that decision?",["First choice unavailable","Advice","Price","Pack size","Material fit","Quality concerns","No suitable product","Other",unsure],when("B09 · Switched or did not buy glue",a=>["Bought another brand","Bought a different solution","Left without buying"].includes(a.B09))),
 Q("B04","shop","How much did one pack cost?",["Under ₹20","₹20–49","₹50–99","₹100–199","₹200 or more",unsure],purchase),
 Q("B11","shop","What size was that pack?",null,{...purchase,hint:"Include the unit, such as g or ml. Skip if unsure."}),
 M("F01","aided","Which brands had you heard of before this survey?",[...BRANDS,NONE],{random:BRANDS.length}),
 ...order.flatMap((id,index)=>{
   const [,title,text,methods,products]=SCENES.find(row=>row[0]===id);
   const story={story:id,caption:'Story '+(index+1)+' of 3 · '+title};
   return [
    Q(id,"scenario",text,["Use glue",...methods,"Ask someone for help","Other",unsure],{...story,type:"scene",random:4}),
    Q(id+"p","scenario","Which would you reach for?",[...products,"Whatever is at home","Ask the seller","Another adhesive",unsure],{...story,shelf:true,random:products.length,...when(id+" · Chose glue",a=>a[id]==="Use glue")}),
    Q(id+"x","scenario","Which other adhesive?",null,{...story,...when(id+"p · Another adhesive",a=>a[id+"p"]==="Another adhesive")}),
    Q(id+"s","scenario","Imagine your choice is out of stock. What would you do?",["Try another brand","Go to another shop","Ask the seller","Wait","Use a different method","Drop the idea",unsure],{...story,from:id+"p",...when(id+"p · First specific product chosen across the stories",a=>products.includes(a[id+"p"])&&!order.slice(0,index).some(prev=>SCENES.find(row=>row[0]===prev)[4].includes(a[prev+"p"])))})
   ];
 }),
 Q("S04","scenario","Which of these have you done most recently in real life?",["Shoe sole","Paper model","Decorating a box","None of them",unsure]),
 Q("S05","scenario","What mattered most in your choice for that story?",[...reasons.slice(0,9),"Avoiding the work","Not worth doing","Other",unsure],{...when("S04 · Experienced a situation and made a choice",a=>storyChoice(a)&&storyChoice(a)!==unsure),context:storyChoice}),
 Q("F02","fevibond","When did you last personally use Fevibond?",[recent,past,never,unsure],{hint:"Even if the name was unfamiliar earlier, choose the closest answer. It’s fine to be unsure."}),
 Q("F09","fevibond","Where did you first come across Fevibond?",["Shop display","Shopkeeper","Family or friends","Repair professional","School or college","Workplace","TV or print","Online or social media","Other",unsure],informed),
 Q("F03","fevibond","What would you expect Fevibond to be used for?",null,{...informed,hint:"In your own words. Skip if unsure."}),
 Q("F18","fevibond","How confident are you about when to use Fevibond?",["Very confident","Somewhat confident","Not very confident","Not at all confident",unsure],informed),
 Q("F07","fevibond","Have you ever bought Fevibond yourself?",["Yes","No",unsure],informed),
 Q("F15","fevibond","Where did you last buy Fevibond?",outlets,when("F07 · Personally purchased Fevibond",a=>a.F07==="Yes")),
 Q("F04","fevibond","How many times have you used Fevibond in the past year?",["Once","2–3 times","4 or more times",unsure],when("F02 · Recent use",a=>a.F02===recent)),
 Q("F19","fevibond","Was Fevibond the glue you used on the project you described earlier?",["Yes","No",unsure],when("F02 and U01 · Recent Fevibond and category use",a=>uses(a)&&a.F02===recent)),
 Q("F10","fevibond","What did you last use Fevibond for?",jobs,when("F02 · Used Fevibond on a separate or uncertain occasion",a=>tried(a)&&a.F19!=="Yes")),
 M("F11","fevibond","What materials did you join with Fevibond that time?",materials,when("F10 · Separate Fevibond occasion",a=>!!a.F10)),
 Q("F12","fevibond","Why did you use Fevibond that time?",reasons,when("F10 · Separate Fevibond occasion",a=>!!a.F10)),
 Q("F05","fevibond","How satisfied were you with Fevibond overall?",["Very satisfied","Satisfied","Neither","Dissatisfied","Very dissatisfied",unsure],user),
 Q("F14","fevibond","Why haven’t you used Fevibond in the past year?",["No further need","Switched products","Poor results","Price","Couldn’t find it","Others handle the work","Other",unsure],when("F02 · Last use over a year ago",a=>a.F02===past)),
 Q("X02","fevibond","What replaced Fevibond for the same task?",null,when("F14 · Switched products",a=>a.F14==="Switched products")),
 Q("F06","fevibond","What best describes why you haven’t tried Fevibond?",["Never considered it","No suitable task","Prefer another product","Not sure how to use it","Unavailable","Price","Someone else chooses","Other",unsure],when("F01 and F02 · Aware but never tried",a=>aware(a)&&a.F02===never)),
 Q("F08","fevibond","How likely are you to consider Fevibond next time you need glue?",["Very likely","Likely","Neither","Unlikely","Very unlikely","No task in mind",unsure],{...informed,context:a=>a.L01||a.F10||"No recent task reported"}),
 Q("X04","switching","What would help you decide whether to try a new glue?",["See it on my material","Sample","Smaller pack","Lower price","Nearby availability","Seller advice","Instructions","Independent reviews","Nothing","Other",unsure],{random:8}),
 Q("F13","switching","Thinking about glue in general, what frustrates you most?",["Weak hold","Waiting","Mess or stains","Strong smell","Dries in the pack","Unclear instructions","Hard to apply","Choosing the right type","Other","Nothing",unsure],{...project,random:8}),
 M("P04","priorities","Build your ideal glue. What matters most?",["Price","Bond strength","Long-lasting result","Drying time","Easy application","Clean finish","Versatility","Storage","Availability"],{random:9,max:3,hint:"Place up to three stars. Tap again to take one back."}),
 Q("P05","priorities","Which one matters most?",null,{type:"single",optional:false,optionsFn:a=>a.P04,...when("P04 · Shortlisted multiple attributes",a=>a.P04?.length>1)}),
 Q("D02","profile","How do you describe your gender?",["Woman","Man","Another identity","Prefer not to say"],{optional:true}),
 Q("D03","profile","What best describes your occupation?",["School student","College / university student","Salaried employee","Teacher / academic professional","Business owner / self-employed","Skilled tradesperson","Homemaker","Unemployed / looking for work","Retired","Other"]),
 Q("D04","profile","What is your trade?",["Cobbler","Carpenter","Tailor","Electrician","Mechanic","Plumber","Painter","Other"],when("D03 · Skilled tradesperson",a=>a.D03==="Skilled tradesperson")),
 Q("C01","close","If you could change one thing about the glue you use, what would it be?",null,{hint:"You can also share a need that no product has met."})
 ];
}
function profileTitle(a){
 const priority=a.P05||a.P04?.[0];
 return ({"Price":"The careful shopper","Bond strength":"The strength seeker","Long-lasting result":"The long-term planner","Drying time":"The quick finisher","Easy application":"The practical maker","Clean finish":"The detail lover","Versatility":"The all-rounder","Storage":"The thoughtful planner","Availability":"The resourceful maker"})[priority]||"The curious maker";
}

// Each group starts with a card. Secondary fields appear only when eligible.
// Preserve individual field IDs so the analysis and the guide use identical rules.
const pairs = {
 D00:["D01"], L01:["L06"], L03:["L07"], L04:["L05"], B02:["B00","B06","B05"],
 B07:["B08"], B09:["B03"], B04:["B11"], F09:["F03","F18"], F07:["F15"],
 F04:["F19"], F11:["F12"], F05:["F14"], D02:["D03","D04"],
 T11:["T12"], T14:["T15"]
};
const parentOf = Object.fromEntries(Object.entries(pairs).flatMap(([id,ids])=>ids.map(child=>[child,id])));
const screenList = list => list.filter(q=>!parentOf[q.id]);
