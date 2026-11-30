/* ============ EDIT HERE ============ */
// Shooting qualification data. "extra" = optional (*) / extra credit.
const SHOOTING = [
 { code:"NQ.S1", title:"CQC Shooting Qualifications",
   intro:"CQC engagement qualifications measure your ability to shoot at close quarters combat engagement distances for indoor and dense urban environments. If any of the required qualifications are failed for your N9Q.S1 then you must wait no less than 24 hours after your last attempt before you can attempt the qualification again. You are not allowed to warm up prior to testing, as it is supposed to measure your \"cold\" performance.",
   drills:[
    {n:"High Ready", d:"10 & 20", t:"Fire 1 incapacitating shot within 2 seconds."},
    {n:"Low Ready", d:"10 & 20", t:"Fire 1 incapacitating shot within 2 seconds."},
    {n:"Hammer Drill", d:"15", t:"Fire 2 incapacitating shots within 2 seconds."},
    {n:"Bill Drill", d:"15", t:"Fire 6 incapacitating shots within 3 seconds."},
    {n:"Mozambique Drill", d:"15", t:"Fire 2 center incapacitating shots and 1 head incapacitating shot within 3 seconds."},
    {n:"Combat Reload", d:"15", c:"With 1 round loaded into the chamber of the rifle, and another loaded magazine staged:", t:"Fire 1 incapacitating shot, perform a reload, then fire 1 incapacitating shot within 6 seconds."},
    {n:"Transition Drill", d:"15", extra:1, c:"With 1 round loaded into the chamber of the rifle and sidearm, magazines empty:", t:"Fire 1 incapacitating shot from the rifle, then transition to the sidearm and fire 1 incapacitating shot from the sidearm within 4 seconds."},
    {n:"Check Drill", d:"15", extra:1, c:"With 1 round loaded into the chamber of the rifle, 5 loaded into the sidearm, and another 5 loaded into the staged magazine:", t:"Fire 1 incapacitating shot from the rifle, then transition to the sidearm and fire 5 incapacitating shots, then transition back to the rifle, reload, and fire 5 incapacitating shots within 11 seconds."}
   ]},
 { code:"NQ.S2", title:"Standard Shooting Qualifications",
   intro:"Standard engagement qualifications measure your ability to shoot at standard combat engagement distances for rural and urban environments. If any of the required qualifications are failed for your N9Q.S2 then you must wait no less than 24 hours after your last attempt before you can attempt the qualification again. You are not allowed to warm up prior to testing, as it is supposed to measure your \"cold\" performance.",
   drills:[
    {n:"Standing Unready", d:"50", t:"From an unready position, respond to a call for contact, face the target in a standing position, and fire 1 incapacitating shot within 3 seconds."},
    {n:"Kneeling Unready", d:"50", t:"From an unready position, respond to a call for contact, drop to a kneeling position, and fire 1 incapacitating shot within 4 seconds."},
    {n:"Prone Unready", d:"50", t:"From an unready position, respond to a call for contact, drop to a prone position, and fire 1 incapacitating shot within 6 seconds."},
    {n:"Ready", d:"100", t:"From your choice of high or low ready, fire 1 incapacitating shot within 2 seconds."},
    {n:"Kneeling Ready", d:"100", t:"From kneeling in low ready, fire 1 incapacitating shot within 2 seconds."},
    {n:"Prone Ready", d:"100", t:"From prone, fire 3 incapacitating shots untimed."},
    {n:"Kneeling Combat Reload", d:"100", c:"With 1 round loaded into the chamber of the rifle, and another loaded magazine staged:", t:"From kneeling in low ready, fire 1 incapacitating shot, perform a reload, then fire 1 incapacitating shot within 8 seconds."},
    {n:"Prone Combat Reload", d:"100", c:"With 1 round loaded into the chamber of the rifle, and another loaded magazine staged:", t:"From prone, fire 1 incapacitating shot, perform a reload, then fire 1 incapacitating shot within 10 seconds."}
   ]},
 { code:"NQ.S3", title:"Marksmanship Shooting Qualifications",
   intro:"Standard engagement qualifications measure your ability to shoot at the far end of standard combat engagement distances for rural environments. If any of the required qualifications are failed for your N9Q.S3 then you must wait no less than 24 hours after your last attempt before you can attempt the qualification again. You are not allowed to warm up prior to testing, as it is supposed to measure your \"cold\" performance.",
   drills:[
    {n:"Standing Unready", d:"150", t:"From an unready position, respond to a call for contact, face the target in a standing position, and fire 1 incapacitating shot within 3 seconds."},
    {n:"Kneeling Unready", d:"150", t:"From an unready position, respond to a call for contact, drop to a kneeling position, and fire 1 incapacitating shot within 4 seconds."},
    {n:"Prone Unready", d:"150", t:"From an unready position, respond to a call for contact, drop to a prone position, and fire 1 incapacitating shot within 6 seconds."},
    {n:"Ready", d:"200", t:"From your choice of high or low ready, fire 1 incapacitating shot within 2 seconds."},
    {n:"Kneeling Ready", d:"200", t:"From kneeling in low ready, fire 1 incapacitating shot within 2 seconds."},
    {n:"Prone Ready", d:"200", t:"From prone, fire 3 incapacitating shots untimed."},
    {n:"Kneeling Combat Reload", d:"200", c:"With 1 round loaded into the chamber of the rifle, and another loaded magazine staged:", t:"From kneeling in low ready, fire 1 incapacitating shot, perform a reload, then fire 1 incapacitating shot within 15 seconds."},
    {n:"Prone Combat Reload", d:"200", c:"With 1 round loaded into the chamber of the rifle, and another loaded magazine staged:", t:"From prone, fire 1 incapacitating shot, perform a reload, then fire 1 incapacitating shot within 15 seconds."}
   ]},
 { code:"NQ.S4", title:"Pistol Shooting Qualifications",
   intro:"Pistol shooting qualifications measure your ability to draw and fire pistols or other concealed/compact weapons systems. This is to help gauge your combat effectiveness when outside of operational gear, such as on-base locations, or in-community locations. If any of the required qualifications are failed for your N9Q.S4 then you must wait no less than 24 hours after your last attempt before you can attempt the qualification again. You are not allowed to warm up prior to testing, as it is supposed to measure your \"cold\" performance.",
   drills:[
    {n:"Unready", d:"5, 10 & 20", t:"From an unready position, respond to a call for contact, face the target in a standing position, and fire 1 incapacitating shot within 3 seconds."},
    {n:"Seated Unready", d:"5, 10 & 20", t:"From an unready position while either seated or kneeling, respond to a call for contact, stand up, face the target, and fire 1 incapacitating shot within 4 seconds."},
    {n:"Hammer", d:"15", t:"Fire 2 center incapacitating shots in under 2 seconds."},
    {n:"Mozambique Drill", d:"15", t:"Fire 2 center incapacitating shots and 1 head incapacitating shot within 3 seconds."},
    {n:"Combat Reload", d:"15", c:"With 1 round loaded into the chamber of the pistol, and another loaded magazine staged:", t:"Fire 1 incapacitating shot, perform a reload, then fire 1 incapacitating shot within 6 seconds."},
    {n:"Blackfoot Drill", d:"50", t:"From a kneeling and unready position, draw the pistol and fire 1 incapacitating shot within 4 seconds."}
   ]}
];

// "N9Q.F1"-style retest rule shared by the First Aid sections
const retest = c => " If any of the required qualifications are failed for your N9Q." + c + " then you must wait no less than 24 hours after your last attempt before you can attempt the qualification again. You are not allowed to warm up prior to testing, as it is supposed to measure your \"cold\" performance.";

// First Aid qualifications, in MARCHE order. "letter" shows in the left column in place of a distance.
const FIRSTAID = [
 { code:"NQ.F1", letter:"M", title:"Massive Hemorrhage Qualifications",
   intro:"Massive hemorrhage qualifications measure your ability to stop life-threatening bleeding on yourself and on a casualty. Bleeding kills faster than any other problem on this list, so it comes first." + retest("F1"),
   drills:[
    {n:"Self-Aid Tourniquet: Arm", c:"With a tourniquet stowed in your kit, and bleeding simulated on your own arm:", t:"Using one hand, apply the tourniquet at least 2 inches above the wound, tighten it until the bleeding is stopped, and lock it in place within 60 seconds."},
    {n:"Self-Aid Tourniquet: Leg", c:"With a tourniquet stowed in your kit, and bleeding simulated on your own leg:", t:"Apply the tourniquet at least 2 inches above the wound, tighten it until the bleeding is stopped, and lock it in place within 60 seconds."},
    {n:"Buddy-Aid Tourniquet", c:"With a casualty bleeding from a simulated limb wound, and a tourniquet from the casualty's kit:", t:"Apply the tourniquet at least 2 inches above the wound, tighten it until the bleeding is stopped, lock it in place, and write the time of application on the casualty within 90 seconds."},
    {n:"Wound Packing", c:"With a simulated wound that cannot take a tourniquet, gauze, and a pressure bandage:", t:"Expose the wound, pack the gauze tightly onto the source of the bleeding, hold continuous pressure for at least 3 minutes, then apply the pressure bandage."},
    {n:"Bleeding Reassessment", extra:1, t:"Recheck every tourniquet and dressing for renewed bleeding, loose wraps, and circulation below the injury, and report the results out loud within 30 seconds."}
   ]},
 { code:"NQ.F2", letter:"A", title:"Airway Qualifications",
   intro:"Airway qualifications measure your ability to open and keep open the airway of a casualty who cannot protect it themselves." + retest("F2"),
   drills:[
    {n:"Open the Airway", c:"With a simulated unconscious casualty lying on their back:", t:"Open the airway using a chin lift, then repeat using a jaw thrust, and check for breathing within 15 seconds each."},
    {n:"Nasopharyngeal Airway", c:"With a simulated unconscious casualty whose airway is blocked, and an NPA and lubricant in your kit:", t:"Open the airway, lubricate the NPA, insert it along the floor of the nostril until the flange sits at the nostril opening, and confirm the casualty is breathing within 60 seconds."},
    {n:"Recovery Position", c:"With a simulated unconscious casualty who is breathing:", t:"Roll the casualty into the recovery position so the airway stays clear, and confirm they are still breathing within 20 seconds."},
    {n:"Sit-Up Airway Position", extra:1, c:"With a simulated conscious casualty who is struggling to breathe through a facial injury:", t:"Help the casualty into whatever position best protects their airway, such as sitting up and leaning forward, and keep watching their breathing within 20 seconds."}
   ]},
 { code:"NQ.F3", letter:"R", title:"Respiration Qualifications",
   intro:"Respiration qualifications measure your ability to find and treat problems with a casualty's breathing, including open chest wounds." + retest("F3"),
   drills:[
    {n:"Respiration Check", c:"With a casualty who has a simulated chest injury:", t:"Look, listen, and feel for the rate and effort of breathing, check that both sides of the chest rise evenly, and report your findings out loud within 30 seconds."},
    {n:"Chest Seal", c:"With a simulated open chest wound, and a chest seal in your kit:", t:"Expose the chest, apply the chest seal over the wound, and check for and cover any exit wound within 60 seconds."}
   ]},
 { code:"NQ.F4", letter:"C", title:"Circulation Qualifications",
   intro:"Circulation qualifications measure your ability to recognize shock and to find bleeding that is not obvious." + retest("F4"),
   drills:[
    {n:"Shock Check", c:"With a simulated casualty who has lost a lot of blood:", t:"Check mental status, skin color and temperature, and the radial pulse, and report whether the casualty is showing signs of shock within 30 seconds."},
    {n:"Full-Body Bleed Check", c:"With a fully clothed casualty with several simulated wounds, some of them hidden:", t:"Check the casualty from head to toe, including the back and groin, exposing and then covering each area, and find every wound within 90 seconds."},
    {n:"Shock Positioning", c:"With a casualty showing signs of shock, and all major bleeding already controlled:", t:"Keep the casualty lying on their back, cover them to keep them warm, and recheck their pulse and breathing within 30 seconds."}
   ]},
 { code:"NQ.F5", letter:"H", title:"Head Injury & Hypothermia Qualifications",
   intro:"Head injury and hypothermia qualifications measure your ability to assess a head injury and to keep a casualty warm. Heat loss makes every other injury worse." + retest("F5"),
   drills:[
    {n:"Head Injury Check", c:"With a simulated casualty with a head injury and a weapon within reach:", t:"Disarm the casualty, check how alert they are (alert, responds to voice, responds to pain, or unresponsive), check their pupils, and report your findings out loud within 45 seconds."},
    {n:"Hypothermia Prevention", c:"With a casualty lying on cold ground in wet clothing, and a heat-reflective blanket in your kit:", t:"Remove the wet clothing if possible, get the casualty off the ground onto an insulating surface, and wrap them in the blanket so they are covered head to toe within 3 minutes."}
   ]},
 { code:"NQ.F6", letter:"E", title:"Everything Else Qualifications",
   intro:"Everything else qualifications cover the care that remains once the life threats above are handled: splinting, eye and burn care, records, and moving the casualty." + retest("F6"),
   drills:[
    {n:"Splint a Limb", c:"With a casualty with a simulated broken limb, and splint materials:", t:"Check feeling, movement, and circulation below the injury, immobilize the joints above and below it, and check feeling, movement, and circulation again within 4 minutes."},
    {n:"Eye Shield", extra:1, c:"With a casualty with a simulated eye injury, and a rigid eye shield:", t:"Cover the injured eye with the eye shield without pressing on the eye within 60 seconds."},
    {n:"Burn Dressing", extra:1, c:"With a casualty with a simulated burn, and a dry sterile dressing:", t:"Cover the burn with the dry dressing and keep the casualty warm within 90 seconds."},
    {n:"Casualty Card and Handoff", c:"With a casualty you have just treated:", t:"Fill out a casualty card with their injuries, their treatments, and the time of each tourniquet, then give a verbal handoff to the next responder within 90 seconds."},
    {n:"Drag or Carry", c:"With an unresponsive casualty in the open:", t:"Move the casualty 15 meters to cover using a one-person drag or carry, protecting their head, within 90 seconds."}
   ]}
];

// Field Guide: the training pipeline for taking people with no military experience to security-operations standard.
// Edit the text here. Codes like NQ.S1 or NQ.F3 become tappable links to that qualification.
const FIELDGUIDE = {
  purpose: "This guide is the N-9 curriculum for turning volunteers with no military experience into operators who can carry out security operations once the contingency is active: guarding people, places, and supplies.",
  endState: [
    "Handle weapons safely and shoot to the NQ.S1 and NQ.S2 standards.",
    "Give first aid to the MARCHE standard (NQ.F1 to NQ.F6).",
    "Communicate clearly by radio, by voice, and by hand signals.",
    "Move and work as part of a four-person team.",
    "Search and secure a building, hold a post, run a checkpoint, and defend a perimeter.",
    "Use only as much force as the threat demands, and know when to withdraw."
  ],
  scope: "This is a security curriculum, not an assault curriculum. Operators protect and hold; they do not go looking for fights. When a fight can be avoided, calmed down, or broken off, that is the right outcome.",
  howTo: "Plan for no more than 12 trainees per instructor, plus a safety officer for every drill that uses simulation or live weapons. The full pipeline is eight weeks at five days a week. If the contingency forces a shorter course, cut repetitions, never safety, first aid, communications, or the rules for the use of force.",
  phases: [
   { id:"fg-0", code:"FG.0", title:"Intake & Screening", when:"1–2 days",
     goal:"Learn who you have, set expectations, and teach the rules that everything else depends on.",
     lessons:[
      ["Chain of command","Who leads, how orders pass down, and how any operator can raise a concern or call a stop."],
      ["Safety brief","The four weapon safety rules and the range commands. Anyone, of any rank, can call STOP at any time."],
      ["Rules for the use of force","Necessity, proportionality, and the escalation ladder: shout, show, shove, shoot. The ladder is a teaching aid. You never climb higher than the threat requires, and deadly force is only for a threat to life."],
      ["Fitness and medical screen","Record injuries, medical limits, eyesight, and hearing so no one is pushed past what is safe."],
      ["Aptitude check","Note who stays calm, who communicates well, and who already has useful skills such as medicine, driving, mechanics, or navigation."],
      ["Team formation","Form teams of four (a team leader and three operators) and pair everyone with a buddy."]
     ],
     exit:["Every trainee can state the four safety rules and the range commands.","Every trainee is on a team and has a buddy."] },
   { id:"fg-1", code:"FG.1", title:"Foundations", when:"Week 1",
     goal:"Build safe habits, basic fitness, first aid, and clear communication before anything fast or loud.",
     lessons:[
      ["Weapon handling","Loading, unloading, clearing, and carrying a weapon safely. Start with inert training weapons."],
      ["Marksmanship fundamentals","Stance, grip, sight picture, breathing, and trigger control. Dry practice first, then live fire at short range with one shooter at a time."],
      ["First aid: bleeding and airway","The MARCHE order, tourniquets, wound packing, and opening an airway. Practice until it is automatic."],
      ["Radio and voice communication","Clear, short messages: who you are calling, who you are, the message, and a clear sign-off. Phonetic alphabet and plain speech."],
      ["Hand and arm signals","A small set of silent signals for stop, move, danger, and rally."],
      ["Navigation","Reading a map, using a compass, and giving a grid reference or landmark so others can find you."],
      ["Conditioning","Build up to moving with weight, and to dragging or carrying a casualty. Add load slowly to avoid injury."],
      ["Buddy system","Check each other's gear, know where your buddy is, and speak up when something is wrong."]
     ],
     exit:["Passes a safe-handling test with zero safety violations.","NQ.F1 and NQ.F2 passed.","Can send and receive a clear radio message and give a grid reference."] },
   { id:"fg-2", code:"FG.2", title:"Individual Skills", when:"Weeks 2–3",
     goal:"Make every operator competent alone before asking them to work in a team.",
     lessons:[
      ["Marksmanship to standard","Train toward the NQ.S1 and NQ.S2 drills, adding the NQ.S4 pistol drills once rifle handling is safe. Add time pressure gradually."],
      ["Weapon manipulation","Reloads, clearing stoppages, and switching to a sidearm."],
      ["Moving with a weapon","Using cover and concealment, crossing open ground, moving between cover, and keeping a low profile."],
      ["Observation and reporting","What to look for, and how to report it in a fixed order: size, activity, location, unit, time, equipment."],
      ["Calls and reports","Standard calls such as contact, reloading, and moving, and passing on a casualty report."],
      ["First aid to standard","Airway, respiration, circulation, head injury, hypothermia, and everything else, tested against NQ.F2 to NQ.F6."],
      ["Verbal skills and de-escalation","Giving clear commands, speaking to frightened or angry people, and lowering the temperature before force is ever needed."],
      ["Searching people, bags, and vehicles","Safe, respectful security checks, done in pairs with one searching and one watching."]
     ],
     exit:["NQ.S1 and NQ.S2 passed.","NQ.F1, NQ.F2, NQ.F3, NQ.F4, NQ.F5 and NQ.F6 passed.","Passes a written and oral check on the rules for the use of force."] },
   { id:"fg-3", code:"FG.3", title:"Team Skills", when:"Weeks 4–5",
     goal:"Four operators moving, talking, and shooting as one team.",
     lessons:[
      ["Formations","The wedge and the file, with about 10 meters between operators, changing formation on command, and keeping all-round awareness."],
      ["Movement techniques","Traveling when no threat is expected, traveling overwatch when one might be, and bounding overwatch when one is present. One element moves while the other watches."],
      ["Team leader's orders","A short, repeatable order format: the situation, the mission, how it will be done, who supports, and the signals."],
      ["Fire and maneuver","One element fires or watches while the other moves, to reach cover, protect a position, or break contact. Teach it in stages: walk it with no weapons, then training weapons, then simulation weapons, then slow live fire on a controlled range."],
      ["Breaking contact","Withdrawing in order, by bounds, to a rally point, with a head count so no one is left behind."],
      ["Building search and security","Moving through halls, doors, corners, and rooms to search and secure a building the team is protecting. Teach sectors, calls, and weapon control. No live fire inside buildings until teams have passed with simulation weapons."],
      ["Casualty drills as a team","Treat a casualty while the team keeps security, move the casualty, and hand off to the next responder (NQ.F6)."],
      ["Stress inoculation","Add noise, time pressure, and fatigue a little at a time, always with a safety officer watching."]
     ],
     exit:["Team passes a graded fire-and-maneuver lane with simulation weapons.","Team passes a graded building-search lane with simulation weapons.","Zero safety violations across both lanes.","NQ.S1 passed again cold."] },
   { id:"fg-4", code:"FG.4", title:"Security Operations", when:"Weeks 6–7",
     goal:"Apply the skills to the real job: guarding places, people, and supplies.",
     lessons:[
      ["Guard posts and watch","Standing a post, observation sectors, watch rotation, staying alert, handover between shifts, and keeping a log."],
      ["Perimeter security","Choosing positions, overlapping sectors, observation posts, noise and light discipline, and alarm signals."],
      ["Access control and checkpoints","Layout, roles (searcher, cover, talker, supervisor), checking people and vehicles, handling refusals, and using the escalation ladder."],
      ["Patrols","Planning, rehearsing, choosing routes, formations, reporting, and returning safely."],
      ["Escorts and supply runs","Protecting people and supplies on the move: vehicle spacing, communication, halts, and breakdown drills."],
      ["Quick reaction force","Responding to a call from a post, staying ready, loading out, and handing over."],
      ["Casualty evacuation","Getting a casualty from a post to care and handing over treatment."],
      ["Dealing with civilians","Crowds, refugees, and desperate or hostile people. Treat children and the injured with care, detain only when necessary, treat detainees humanely, and hand them over."],
      ["Scenario lanes","Run every skill above as a role-played scenario with simulation weapons, then review it in a debrief."]
     ],
     exit:["Team completes a full scenario covering a checkpoint, a perimeter, a quick-reaction call, and a casualty.","Every operator uses the escalation ladder correctly and without prompting.","Zero safety violations."] },
   { id:"fg-5", code:"FG.5", title:"Evaluation & Certification", when:"Week 8",
     goal:"Prove it, then keep proving it.",
     lessons:[
      ["Final exercise","A multi-hour scenario that covers every phase, with role-players, simulation weapons, surprises, and safety officers throughout."],
      ["Cold qualification","Run NQ.S1, NQ.S2, NQ.F1, NQ.F2, NQ.F3, NQ.F4, NQ.F5 and NQ.F6 with no warm-up."],
      ["Written and oral checks","Safety rules, rules for the use of force, communications, and the MARCHE order."],
      ["Peer feedback","Teammates rate each other on reliability, communication, and judgment."],
      ["Sign-off","Two instructors sign off each operator. Anyone who falls short gets targeted retraining, unless the problem is safety."],
      ["Sustainment","Weekly drills, a monthly team exercise, and regular re-qualification, with rest built in."]
     ],
     exit:["All required drills in NQ.S1, NQ.S2, NQ.F1, NQ.F2, NQ.F3, NQ.F4, NQ.F5 and NQ.F6 passed cold.","Final exercise passed with two instructor sign-offs."] }
  ],
  principles: [
    "Explain, demonstrate, practice, then test. Say it, show it, let them do it, then check it.",
    "Crawl, walk, run. Slow is smooth, and smooth becomes fast.",
    "Weapons progress in steps: inert training weapons, then simulation weapons, then live fire on a static range. Live fire with movement is only for operators who have earned it.",
    "Teach a few things well rather than many things badly.",
    "Debrief every session: what was meant to happen, what happened, why, and what to change.",
    "Teach judgment, not just technique. A conflict that ends without a shot is a win.",
    "Watch for heat, cold, dehydration, fatigue, and injury. Rest is part of training.",
    "Hold the standard steady and change the teaching, not the pass mark."
  ],
  safety: [
    "Treat every weapon as loaded.",
    "Never point a weapon at anything you are not willing to destroy.",
    "Keep your finger off the trigger until your sights are on the target and you have decided to shoot.",
    "Know your target, and what is around and beyond it.",
    "Anyone can call STOP, and everything stops until the safety officer says go.",
    "Every training event has a safety officer, a first-aid kit, and a plan for reaching medical care.",
    "Eye and ear protection stay on during all live or simulated fire.",
    "No live ammunition in classrooms or briefing areas. Check weapons and ammunition at the start and end of every session.",
    "Simulation weapons are clearly marked so they cannot be mistaken for real ones."
  ]
};

// Every qualification set the Qualification page offers
const QUALS = {
  shooting: { title:"Shooting Qualifications",   crumb:"Shooting",  code:"NQ.S", eyebrow:"Range standards", sections:SHOOTING },
  firstaid: { title:"First Aid Qualifications",  crumb:"First Aid", code:"NQ.F", eyebrow:"MARCHE",
              blurb:"First aid qualifications follow the MARCHE sequence, which is the order to treat life threats: Massive hemorrhage, Airway, Respiration, Circulation, Head injury and Hypothermia, and Everything else.",
              sections:FIRSTAID }
};
/* ============ END EDIT ============ */

const app = document.getElementById("app");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

// ---- progress storage (per device; harmless if unavailable) ----
const KEY = "n9-progress-v1";
let prog = {};
try { prog = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch(e){}
function saveProg(){ try { localStorage.setItem(KEY, JSON.stringify(prog)); } catch(e){} }
const did = (k, si, di) => `${QUALS[k].sections[si].code}.${di}`;

function crumbs(list){
  // list = [[label, href], ..., [label]]
  const back = list.length > 1 ? list[list.length - 2][1] : null;
  const trail = list.map((c, i) => c[1] && i < list.length - 1
      ? `<a href="${c[1]}">${esc(c[0])}</a>` : `<span class="here">${esc(c[0])}</span>`).join('<span class="sep">/</span>');
  return (back ? `<a class="back" href="${back}">&#9664; Back</a>` : "") + `<div class="crumbs">${trail}</div>`;
}
const rule = '<div class="rule"></div>';

// ---- views ----
function home(){
  return `
  <p class="eyebrow">// Official portal</p>
  <h1>November-9</h1>
  <p class="motto">"Silentium est Fortitudo"</p>
  ${rule}
  <div class="searchbox cut"><label for="q">FIND</label>
    <input class="search" id="q" type="search" placeholder="drill, skill, distance… (e.g. prone 100, tourniquet)" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></div>
  <div id="results" class="results"></div>
  <div id="homebody">
  <p>Welcome to the official portal of CABAL SPECIAL TEAM N-9. Known by many as "The Roundtable". November-9 is a small team unit of CABAL International composed of irregular agents. November-9 serves the express purpose of training, supplying, organizing, and leading different sectors necessary to the function of a contingency should one be activated. The unit itself is combat capable, but their primary purpose is to operate independently amongst each individual November-9 agent in order to ensure Contingency operations are running. Compared to other CABAL units, November-9 has the widest variety of training specializations, as well as the most relaxed equipment and uniform standards but some of the most rigid psychological, education, and personality requirements.</p>
  <p>If you are a team member, this is where you will find all of the resources you could possibly need. All non-mission sensitive intel will be shared here, any and all learning resources will be catalogued, and team rosters will be updated and posted here. Check back in to keep up with changes, and to keep yourself prepped for anything.</p>
  <div class="tiles" style="margin-top:22px">
    <a class="tile cut" href="#/qualification"><span class="idx">NQ</span><b>Qualification</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/field-guide"><span class="idx">FG</span><b>Field Guide</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
  </div>
  <p class="xlink">Looking for the contingency organization? See <a href="rhodes-island.html#/rhodes-island">Rhodes Island</a>.</p></div>`;
}

function qualification(){
  return `
  ${crumbs([["Home","#/home"],["Qualification"]])}
  <p class="eyebrow">// Standards</p>
  <h1>Qualification <span class="tag">NQ</span></h1>${rule}
  <p>Task Force November-9 operates at standards which have been set by various special operations forces and law enforcement agencies from around the world. As such, these qualifications will serve as a minimum performance level which must be met by anyone on the team. In order to be accepted into November-9 you must win a unanimous vote from all active members of the team. If the vote succeeds, you must perform all of the below listed required qualifications. Once these standards are met, you will be accepted, and given a place on the team roster.</p>
  <p class="note">All non-required qualifications are marked with a *, they count as 'extra credit'.</p>
  <div class="tiles" style="grid-template-columns:1fr">
    ${Object.entries(QUALS).map(([k, q]) => `<a class="tile cut wide" href="#/qualification/${k}"><span class="idx">${q.code}</span><b>${esc(q.title)}</b><span class="go"><span>OPEN</span><span>&#9654;</span></span></a>`).join("")}
  </div>`;
}

// derive a par-time badge from the drill text (the text itself is shown unchanged)
function parBadge(t){
  let m = t.match(/within (\d+) seconds/i);  if (m) return "&le; " + m[1] + " SEC";
  m = t.match(/within (\d+) minutes?/i);     if (m) return "&le; " + m[1] + " MIN";
  m = t.match(/in under (\d+) seconds/i);    if (m) return "&lt; " + m[1] + " SEC";
  if (/untimed/i.test(t)) return "UNTIMED";
  return "";
}
function leftBlock(sec, d){
  if (sec.letter) return `<div class="dist"><span class="num">${esc(sec.letter)}</span></div>`;
  const long = d.d.length > 3;
  return `<div class="dist"><span class="num${long ? " sm" : ""}">${esc(d.d)}</span><span class="u">METERS</span></div>`;
}
function distLine(sec, d){ return sec.letter ? "" : ` | DISTANCE ${d.d} METERS`; }

function qualPage(k){
  const q = QUALS[k];
  let out = `${crumbs([["Home","#/home"],["Qualification","#/qualification"],[q.crumb]])}
  <p class="eyebrow">// ${esc(q.eyebrow)}</p>
  <h1>${esc(q.title)} <span class="tag">${q.code}</span></h1>${rule}
  ${q.blurb ? `<p>${esc(q.blurb)}</p>` : ""}
  <div class="total cut"><div class="prog"><span>Required drills passed</span></div>
    <div class="big" id="ptotal"></div><div class="bar" style="margin-top:10px"><i id="ptotalbar"></i></div></div>`;
  q.sections.forEach((s, si) => {
    if (si) out += `<div class="divider" aria-hidden="true"></div>`;
    out += `<section class="sec" id="${s.code}">
      <div class="sec-h cut"><span class="code cut">${s.code}</span><h2>${esc(s.title)}</h2></div>
      <p class="intro">${esc(s.intro)}</p>
      <div class="prog"><span id="p${si}"></span><div class="bar"><i id="pb${si}"></i></div></div>
      <ul class="drills">`;
    s.drills.forEach((d, di) => {
      const id = did(k, si, di), done = prog[id] ? " done" : "", pb = parBadge(d.t);
      out += `<li class="drill cut${done}" id="d-${k}-${si}-${di}">
        <button class="chk cut" data-id="${id}" aria-label="Mark ${esc(d.n)} passed" aria-pressed="${!!prog[id]}">${prog[id] ? "&#10003;" : ""}</button>
        ${leftBlock(s, d)}
        <div class="main"><div class="nm">${esc(d.n)}${d.extra ? "*" : ""}</div>
          <div class="badges">${pb ? `<span class="b par">${pb}</span>` : ""}${d.extra ? '<span class="b ex">Extra credit</span>' : ""}</div>
          ${d.c ? `<span class="cond">${esc(d.c)}</span>` : ""}
          <p class="txt">${esc(d.t)}</p></div></li>`;
    });
    out += `</ul></section>`;
  });
  out += `<div class="foot"><span>Checkmarks are your own tracker &mdash; saved on this device only.</span><button class="linkbtn" id="reset">Clear checkmarks</button></div>`;
  return out;
}

function updateProgress(k){
  let allReq = 0, allDone = 0;
  QUALS[k].sections.forEach((s, si) => {
    let req = 0, done = 0;
    s.drills.forEach((d, di) => { if (!d.extra) { req++; if (prog[did(k, si, di)]) done++; } });
    allReq += req; allDone += done;
    const el = document.getElementById("p" + si), b = document.getElementById("pb" + si);
    if (el) el.textContent = `${done} / ${req} required`;
    if (b) b.style.width = (req ? 100 * done / req : 0) + "%";
  });
  const t = document.getElementById("ptotal"), b = document.getElementById("ptotalbar");
  if (t) t.innerHTML = `${allDone} <em>/</em> ${allReq}`;
  if (b) b.style.width = (allReq ? 100 * allDone / allReq : 0) + "%";
}

// ---- Rhodes Island (The Cassandra Initiative) ----
const SITES = {
  n9: { title:"November-9", sub:"CABAL Special Team // Unit Handbook", mark:"", est:"Established in 2024" },
  ri: { title:"The Cassandra Initiative", sub:"Rhodes Island // CABAL Tactical International", mark:'<img src="img/rook.png" alt="">', est:"Established in 2020" }
};
function setSite(k){
  const x = SITES[k];
  document.getElementById("ttl-b").textContent = x.title;
  document.getElementById("ttl-s").textContent = x.sub;
  const mk = document.getElementById("mark"); mk.innerHTML = x.mark; mk.style.display = x.mark ? "" : "none";
  document.title = k === "ri" ? "Rhodes Island" : "November-9 Handbook";
  document.body.classList.toggle("ri", k === "ri");
  document.getElementById("sitefoot").textContent = x.est;
  const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = k === "ri" ? "#3a96ff" : "#100f0d";
}
const sech = t => `<div class="sec-h nocode cut"><h2>${t}</h2></div>`;

function rhodesHome(){
  return `
  <p class="eyebrow">// CABAL Tactical International</p>
  <h1>The Cassandra Initiative</h1>
  <p class="motto" style="font-size:1.5rem;letter-spacing:.2em">Rhodes Island</p>
  ${rule}
  <blockquote class="quote">"Look back over the past, with its changing empires that rose and fell, and you can foresee the future, too."<cite>&mdash; Marcus Aurelius</cite></blockquote>
  <p>Created and maintained by CABAL TACTICAL INTERNATIONAL (CTI). RHODES ISLAND is named after a Greek island which was once owned by the Knights Hospitaller, a medical organization that doubled as a paramilitary force. Shamelessly inspired by the team from a popular video game. RHODES ISLAND is a designation for the team, and subsequent community and organization, that will be rallied when absolutely necessary. This organization is to serve one purpose: to save lives.</p>
  <p>Through any tragedies natural or manmade, RHODES ISLAND will serve as a humanitarian beacon through any darkness the future may bring. If you were directed here, it is because you were deemed well-suited for the initial wave of prepared individuals who, should you be called to action, will strive to make the world a better place when others are decided on destroying it.</p>
  <p>RHODES ISLAND is a contingency organization that will be activated when it is absolutely needed; whether it be during a deadly outbreak, civil unrest, foreign invasion, or political/governmental collapse. When RHODES ISLAND is activated, you will be given notification and instruction from the individual who delivered you your notification of eligibility for being a <strong>first wave agent</strong>.</p>
  <div style="margin-top:26px">${sech("Passing the Torch")}</div>
  <p>RHODES ISLAND will rely on any individuals, professional or novice, in the fields of medicine, technology, mechanics, science, military, law enforcement, music, art, and any other profession that allows modern society to function and advance. If you know of any individuals who excel in these fields, and would devote themselves to bettering the world should the worst come to pass, please <strong>pass the torch</strong>.</p>
  <p>You are responsible for communication with those you share this card with should RHODES ISLAND be activated.</p>
  <p>It goes without saying, these cards should only be given to those you trust.</p>
  <p class="callout cut">(RHODES ISLAND is not a plot to overthrow, challenge, or terrorize any current government or society. It is merely a backup plan, for peace of mind, that if the government should collapse; we will continue to thrive, to learn, and to persevere.)</p>
  <div class="sub">Sections</div>
  <div class="tiles">
    <a class="tile cut" href="#/rhodes-island/units"><span class="idx">01</span><b>Units &amp; Branches</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/rhodes-island/preparation"><span class="idx">02</span><b>Preparation</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
  </div>`;
}

function rhodesUnits(){
  return `${crumbs([["Rhodes Island","#/rhodes-island"],["Units & Branches"]])}
  <p class="eyebrow">// Organization</p>
  <h1>Units &amp; Branches</h1>${rule}
  <p>RHODES ISLAND is made up of multiple units, all of which are necessary for its survival, operation, and success. Below are displayed the images, and brief descriptions of each unit.</p>
  <div class="sub">Units</div>
  <article class="unit cut">
    <img src="img/n9-patch.png" alt="November-9 patch: a knight's helmet beneath a crown on a shield">
    <div>
      <h3>N-9 "The Roundtable"</h3>
      <p>November-9, also known as The Roundtable, is a small unit of irregular clandestine agents. November-9 operates with incredibly loose regulations, and absolute authority to accomplish the goals of preparing, operating, and improving all facets of The Cassandra Initiative for the means of improving security, quality of life, and functionality for RHODES ISLAND. November-9 is a secretive unit, with a private recruitment process and a hidden roster. November-9, along with the CEF, are the only two units that exist and operate prior to the activation of the contingency.</p>
      <p>November-9 is typically depicted with a patch shape similar to a shield, bearing the icon of a knight's helmet, a horned skull, or an downturned hammer.</p>
      <p>November-9 has a portal, to be used for November-9 operations, or those wanting to research the unit further.</p>
      <a class="btn cut" href="index.html#/home">Open N-9 portal &#9654;</a>
    </div>
  </article>
  <article class="unit cut">
    <img src="img/cef.png" alt="CEF emblem: a tower bearing a skull, flanked by scimitars">
    <div>
      <h3>CEF "Raiders"</h3>
      <p>CEF, the Contingency Expeditionary Force, serves as the specialized combative force for RHODES ISLAND, specializing in forward recon, security, protection, area denial, and rapid seizure of territory. The CEF is made up of the best of the best, and draws multidisciplinary personnel from all branches of RHODES ISLAND. The CEF, along with N-9, are the only two units that exist and operate prior to the activation of the contingency.</p>
      <p>The CEF logo is the CABAL TACTICAL tower, bearing the signature skull from their namesake: MARSOC, or the Marine Raiders. The tower is usually flanked on either side by scimitars, and sometimes encircled by a wreath.</p>
    </div>
  </article>`;
}

function rhodesPrep(){
  return `${crumbs([["Rhodes Island","#/rhodes-island"],["Preparation"]])}
  <p class="eyebrow">// Readiness</p>
  <h1>Preparation</h1>${rule}
  <p>In preparation for the potential activation of RHODES ISLAND in the near or far future, we recommend that you procure a few items as initial preparedness, depending on the field that you were chosen for:</p>
  <p>General Items include, but are not limited to: basic first aid supplies, 14-days of adequate water and food, durable clothing, a backpack or satchel, and any other amenities you feel are necessary (a tarp, tent, camping stove, etc.)</p>
  <p>If you have previous military, law enforcement, firearm, or tactical training, we recommend that you bring any firearms or ammunition you own and can carry (common calibers preferred: 9mm, 45., 5.56x45mm, .223, .308, etc.), as well as any body armor or personal protection equipment you own.</p>
  <p>If you specialize in the medical, scientific, or technological fields we recommend that you bring equipment pertaining to your professions that allow you to utilize your skills in the field.</p>`;
}

// ---- Field Guide ----
// turn "NQ.S1" / "NQ.F3" in text into links to that qualification section
const lk = t => esc(t).replace(/NQ\.([SF])(\d)/g, (m, l, n) =>
  `<a class="linkcode" href="#/qualification/${l === "S" ? "shooting" : "firstaid"}@NQ.${l}${n}">NQ.${l}${n}</a>`);

function fieldGuide(){
  const g = FIELDGUIDE;
  const phases = g.phases.map(p => `
    <details class="phase" id="${p.id}">
      <summary class="cut"><span class="code cut">${p.code}</span><span class="ptitle">${esc(p.title)}</span><span class="pwhen">${esc(p.when)}</span></summary>
      <div class="pbody">
        <p class="goal">${esc(p.goal)}</p>
        <ul class="lessons">${p.lessons.map(l => `<li class="lesson cut"><b>${esc(l[0])}</b>${lk(l[1])}</li>`).join("")}</ul>
        <div class="passbox cut"><h4>Pass standard</h4><ul class="sq">${p.exit.map(e => `<li>${lk(e)}</li>`).join("")}</ul></div>
      </div>
    </details>`).join("");
  const glance = g.phases.map(p => `<a class="pipe cut" href="#/field-guide@${p.id}"><span class="code cut">${p.code}</span><span class="ptitle">${esc(p.title)}</span><span class="pwhen">${esc(p.when)}</span></a>`).join("");
  return `${crumbs([["Home","#/home"],["Field Guide"]])}
  <p class="eyebrow">// Contingency training</p>
  <h1>Field Guide <span class="tag">FG</span></h1>${rule}
  <p>${lk(g.purpose)}</p>
  <div class="sub">End state</div>
  <p>By the end of the pipeline, a trained operator can:</p>
  <ul class="sq">${g.endState.map(e => `<li>${lk(e)}</li>`).join("")}</ul>
  <p class="callout cut" style="margin-top:18px">${lk(g.scope)}</p>
  <p>${lk(g.howTo)}</p>
  <div class="sub">Pipeline at a glance</div>
  <div class="pipes">${glance}</div>
  <div class="sub">Phases</div>
  <div class="fgbar"><button class="linkbtn" id="fg-expand">Expand all</button><button class="linkbtn" id="fg-collapse">Collapse all</button></div>
  ${phases}
  <div class="sub">Instructor principles</div>
  <ul class="sq">${g.principles.map(e => `<li>${esc(e)}</li>`).join("")}</ul>
  <div class="sub">Safety rules</div>
  <ul class="sq">${g.safety.map(e => `<li>${esc(e)}</li>`).join("")}</ul>`;
}

function wireFG(anchor){
  const all = () => app.querySelectorAll("details.phase");
  document.getElementById("fg-expand").addEventListener("click", () => all().forEach(d => d.open = true));
  document.getElementById("fg-collapse").addEventListener("click", () => all().forEach(d => d.open = false));
  if (anchor) {
    const el = document.getElementById(anchor);
    if (el) { el.open = true; el.scrollIntoView({block:"start"}); }
  }
}

// ---- router ----
function route(){
  const h = (location.hash || window.DEFAULT_ROUTE || "#/home").replace(/^#\/?/, "");
  const [page, anchor] = h.split("@");
  let html, site = "n9", qk = null;
  if (page === "qualification") html = qualification();
  else if (page.startsWith("qualification/") && QUALS[page.split("/")[1]]) { qk = page.split("/")[1]; html = qualPage(qk); }
  else if (page === "field-guide") html = fieldGuide();
  else if (page === "rhodes-island") { html = rhodesHome(); site = "ri"; }
  else if (page === "rhodes-island/units") { html = rhodesUnits(); site = "ri"; }
  else if (page === "rhodes-island/preparation") { html = rhodesPrep(); site = "ri"; }
  else html = home();
  const own = (window.DEFAULT_ROUTE || "#/home").indexOf("rhodes") > -1 ? "ri" : "n9";
  if (site !== own) { location.replace(window.DEFAULT_ROUTE); return; }
  setSite(site);
  app.innerHTML = html;
  window.scrollTo(0, 0);
  if (qk) wireQual(qk, anchor);
  if (page === "field-guide") wireFG(anchor);
  if (!qk && site === "n9" && page !== "qualification") wireSearch();
}
window.addEventListener("hashchange", route);

function wireQual(k, anchor){
  updateProgress(k);
  app.querySelectorAll(".chk").forEach(btn => btn.addEventListener("click", () => {
    const id = btn.dataset.id, li = btn.closest(".drill");
    if (prog[id]) delete prog[id]; else prog[id] = 1;
    saveProg();
    const on = !!prog[id];
    li.classList.toggle("done", on);
    btn.innerHTML = on ? "&#10003;" : "";
    btn.setAttribute("aria-pressed", on);
    updateProgress(k);
  }));
  document.getElementById("reset").addEventListener("click", () => {
    if (confirm("Clear the checkmarks on this page?")) {
      QUALS[k].sections.forEach((s, si) => s.drills.forEach((d, di) => delete prog[did(k, si, di)]));
      saveProg(); route();
    }
  });
  if (anchor) {
    const el = document.getElementById(anchor);
    if (el) { el.scrollIntoView({block:"center"}); el.classList.add("flash"); setTimeout(() => el.classList.remove("flash"), 2200); }
  }
}

function wireSearch(){
  const q = document.getElementById("q"), res = document.getElementById("results"), body = document.getElementById("homebody");
  if (!q) return;
  q.addEventListener("input", () => {
    const term = q.value.trim().toLowerCase();
    if (term.length < 2) { res.innerHTML = ""; body.hidden = false; return; }
    const words = term.split(/\s+/);
    const hits = [];
    Object.entries(QUALS).forEach(([k, set]) => set.sections.forEach((s, si) => s.drills.forEach((d, di) => {
      const hay = `${d.n} ${d.d ? d.d + " meters" : ""} ${d.c || ""} ${d.t} ${s.title} ${s.code} ${set.title}`.toLowerCase();
      if (words.every(w => hay.includes(w))) hits.push({k, s, d, si, di});
    })));
    body.hidden = true;
    res.innerHTML = hits.length ? hits.map(h =>
      `<a class="cut" href="#/qualification/${h.k}@d-${h.k}-${h.si}-${h.di}"><b>${esc(h.d.n)}${h.d.extra ? "*" : ""}${h.d.d ? " &mdash; " + esc(h.d.d) + " m" : ""}</b>
       <small>${esc(h.s.code)} // ${esc(h.s.title)}</small><span>${esc(h.d.t)}</span></a>`).join("")
      : `<div class="empty">No drills match &ldquo;${esc(q.value)}&rdquo;</div>`;
  });
}

route();

// ---- offline support (works when served over https or localhost) ----
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
