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
  purpose: "This guide is the N-9 curriculum for turning volunteers with no military experience into operators who can pass every N-9 qualification and carry out security operations once the contingency is active: guarding people, places, and supplies. Each lesson says what to teach and how to teach it, and points to the study decks (SG) that trainees use to learn the facts.",
  endState: [
    "Handle weapons safely and shoot to NQ.S1 and NQ.S2, and to NQ.S.A for selected shooters (SG.9).",
    "Give first aid to the MARCHE standard (NQ.F1 to NQ.F6) and run a casualty scenario (NQ.F7) (SG.4).",
    "Meet the physical gates (NQ.P1 and NQ.P2) (SG.10) and navigate by map and compass (NQ.N1 and NQ.N2) (SG.5).",
    "Use the radio correctly and send MEDEVAC, MIST, SALUTE, SITREP, and call-for-fire reports from memory (NQ.R1, NQ.R2) (SG.1, SG.2, SG.3).",
    "Move, signal, and clear as a four-person team (NQ.M1, NQ.M2, NQ.M3) (SG.6).",
    "Give orders, run reviews, and lead a team (NQ.L1, NQ.L2) (SG.7).",
    "Use only as much force as the threat demands, and know when to withdraw (NQ.T1, NQ.T2) (SG.8).",
    "Search and secure a building, hold a post, run a checkpoint, and defend a perimeter."
  ],
  scope: "This is a security curriculum, not an assault curriculum. Operators protect and hold; they do not go looking for fights. When a fight can be avoided, calmed down, or broken off, that is the right outcome.",
  howTo: "Plan for no more than 12 trainees per instructor, plus a safety officer for every drill that uses simulation or live weapons. The pipeline is twelve weeks at five days a week. If the contingency forces a shorter course, cut repetitions, never safety, first aid, communications, or the rules for the use of force. Every lesson has the same four steps: explain it, show it, let trainees try it slowly, then test it at speed. Trainees study the matching SG deck outside of class, and instructors spot-check with the deck's quiz.",
  phases: [
   { id:"fg-0", code:"FG.0", title:"Intake & Screening", when:"1–2 days",
     goal:"Learn who you have, set expectations, and teach the rules that everything else depends on.",
     lessons:[
      ["Chain of command","Who leads, how orders pass down, and how any operator can raise a concern or call a stop. Draw the chain on a board and have each trainee say who they report to."],
      ["Safety brief (SG.9)","Teach the four safety rules and the range commands by repeating them aloud, then test each trainee one at a time. Anyone, of any rank, can call STOP at any time."],
      ["Rules for the use of force (SG.8)","Necessity, proportionality, and the escalation ladder: shout, show, shove, shoot. Use short role-plays. You never climb higher than the threat requires, and deadly force is only for a threat to life."],
      ["Fitness and medical screen (SG.10)","Record injuries, medical limits, eyesight, and hearing so no one is pushed past what is safe. Get medical clearance before any NQ.P event. Run baseline tests: max strict pull-ups, max push-ups, a 1.5-mile run, a 100-meter swim, and a 2-mile ruck with 20 pounds."],
      ["Aptitude check","Note who stays calm, who communicates well, and who already has useful skills such as medicine, driving, mechanics, or navigation."],
      ["Team formation","Form teams of four (a team leader and three operators) and pair everyone with a buddy."]
     ],
     exit:["Every trainee can state the four safety rules and the range commands.","Baseline fitness results are recorded and every trainee is medically cleared.","Every trainee is on a team and has a buddy."] },
   { id:"fg-1", code:"FG.1", title:"Foundations", when:"Weeks 1–2",
     goal:"Build safe habits, basic fitness, first aid, and clear communication before anything fast or loud.",
     lessons:[
      ["Weapon handling (SG.9)","Teach loading, unloading, clearing, and carrying with inert training weapons. Demonstrate, then have each trainee do it slowly while you watch their muzzle and trigger finger. Only move to live or simulation weapons when every trainee has zero safety violations."],
      ["Marksmanship fundamentals (SG.9)","Teach stance, grip, sight alignment, sight picture, breathing, and trigger press one at a time. Practice dry first, then fire at short range with one shooter at a time and a safety officer behind them."],
      ["First aid: M and A (NQ.F1, NQ.F2) (SG.4)","Teach tourniquets on a training limb until each trainee can apply one in under 60 seconds, one-handed on themselves, and on a partner. Then teach wound packing, and opening and holding an airway. Repeat until it is automatic."],
      ["Radio procedure (NQ.R1) (SG.2)","Teach the call format, the procedure words, the phonetic alphabet, and the number words. Pair trainees back to back with radios and have them pass short messages. Drill the phonetic alphabet daily with flashcards."],
      ["Hand signals (NQ.M3) (SG.6)","Teach the N-9 signal set one signal at a time, then play a game where the leader gives a signal and the team responds. Test by giving signals out of order."],
      ["Map reading (NQ.N1) (SG.5)","Start with the map: grid squares, 6-digit and 8-digit grids, scale, and contour lines. Have each trainee plot and read ten grids a day. Then add the compass: azimuths, back azimuths, and the grid-magnetic conversion drawn on paper."],
      ["Conditioning (NQ.P1, NQ.P2) (SG.10)","Begin the training plan. Three runs a week, a short ruck weekly with 15 to 25 pounds, daily pull-up and push-up sets at about half of each trainee's max, and two swim sessions with a lifeguard. Add no more than 10 percent a week."],
      ["Buddy system","Check each other's gear, know where your buddy is, and speak up when something is wrong."]
     ],
     exit:["Passes a safe-handling test with zero safety violations.","NQ.F1 and NQ.F2 passed.","NQ.R1 passed.","Can read and plot an 8-digit grid and set an azimuth on a compass."] },
   { id:"fg-2", code:"FG.2", title:"Individual Skills", when:"Weeks 3–5",
     goal:"Make every operator competent alone before asking them to work in a team.",
     lessons:[
      ["Marksmanship to standard (NQ.S1 to NQ.S4) (SG.9)","Train the drills one at a time, starting slow and adding time pressure gradually. Teach the pistol only after rifle handling is safe. Always run drills at their stated distance."],
      ["Weapon manipulation","Teach reloads, clearing stoppages with tap-rack-assess, and switching to a sidearm. Run each at half speed, then full speed, with a safety officer."],
      ["Moving with a weapon","Using cover and concealment, crossing open ground, moving between cover, and keeping a low profile."],
      ["First aid: R, C, H, E (NQ.F3 to NQ.F6) (SG.4)","Teach chest seals, shock recognition, head injury and hypothermia care, then splints, burns, eye shields, the casualty card, and drags and carries. Use MARCHE as a checklist the trainee says aloud. Test each skill against its drill."],
      ["Radio reports (NQ.R2) (SG.1, SG.3)","Teach MIST, SALUTE, and SITREP first, because they are short. Then teach the 9-line MEDEVAC one line at a time. Every day, each trainee sends one report from a card, then from memory. Add call for fire last. Use the flashcards and quiz for each deck, every day."],
      ["Land navigation practical (NQ.N1) (SG.5)","Run daily short exercises: plot a point, find it by azimuth and pace count, then add a handrail and an attack point. Then run a daylight course with buddy pairs. Teach what to do when lost: stop, think, observe, plan."],
      ["Verbal skills and de-escalation (SG.8)","Giving clear commands, speaking to frightened or angry people, and lowering the temperature before force is ever needed."],
      ["Searching people, bags, and vehicles","Safe, respectful security checks, done in pairs with one searching and one watching."],
      ["Conditioning","Weeks 3 to 5: long run to 4 miles, ruck to 4 miles with 30 to 35 pounds, one interval day and one sprint day a week."]
     ],
     exit:["NQ.S1 and NQ.S2 passed.","NQ.F1, NQ.F2, NQ.F3, NQ.F4, NQ.F5 and NQ.F6 passed.","NQ.N1 passed.","Passes a written and oral check on the rules for the use of force (NQ.T1)."] },
   { id:"fg-3", code:"FG.3", title:"Team Skills", when:"Weeks 6–8",
     goal:"Four operators moving, talking, and shooting as one team.",
     lessons:[
      ["Formations (NQ.M1) (SG.6)","The wedge and the file, with about 10 meters between operators. Walk them with no weapons first. Change formation on command and keep all-round awareness."],
      ["Movement techniques (NQ.M1) (SG.6)","Traveling when no threat is expected, traveling overwatch when one might be, and bounding overwatch when one is present. One element moves while the other watches. Teach with a diagram on the ground and walk each bound."],
      ["Fire and maneuver","One element fires or watches while the other moves, to reach cover, protect a position, or break contact. Teach it in stages: walk it with no weapons, then training weapons, then simulation weapons, then slow live fire on a controlled range."],
      ["Breaking contact (NQ.M1)","Withdrawing in order, by bounds, to a rally point, with a head count so no one is left behind. Practice the call 'contact' and the first reaction until it is automatic."],
      ["Orders and briefings (NQ.L1) (SG.7)","Teach the warning order first, then the five-paragraph order. Each trainee gives a short order, then the team repeats it back. Teach troop leading procedures as a checklist."],
      ["Barricade and low-light shooting (NQ.S.A) (SG.9)","Teach cover first: shoot from the edge. Then low light: light the area to identify the target, and never shoot at something you have not identified. Then no-shoot discrimination and the doorway. Dry practice, then simulation, then live fire for selected shooters only."],
      ["Land navigation: practical and night (NQ.N2) (SG.5)","Write a route plan every time. Run day courses, then a night course in red light with buddy pairs. Add a ruck once trainees are consistent. Always run a safety bearing and a safety vehicle."],
      ["Casualty drills as a team","Treat a casualty while the team keeps security, move the casualty, and hand off to the next responder with a MIST report (NQ.F7)."],
      ["Conditioning","Weeks 6 to 8: 5-mile run at test pace, 8-mile ruck with 45 pounds, and uniform swim practice with a lifeguard."]
     ],
     exit:["NQ.M1 and NQ.M3 passed.","NQ.R2 passed from memory.","NQ.N2 practice courses completed with a safety officer.","NQ.S.A passed by selected shooters.","Zero safety violations."] },
   { id:"fg-4", code:"FG.4", title:"Security Operations", when:"Weeks 9–10",
     goal:"Apply the skills to the real job: guarding places, people, and supplies.",
     lessons:[
      ["Room entry and clearing (NQ.M2) (SG.6)","Teach with chalk or tape on the floor first. Slice the pie, then two-person entry, then the four-person stack, then threat discrimination. Use inert or simulation weapons and a safety officer. No live fire in buildings."],
      ["Guard posts and watch","Standing a post, observation sectors, watch rotation, staying alert, handover between shifts, and keeping a log."],
      ["Perimeter security","Choosing positions, overlapping sectors, observation posts, noise and light discipline, and alarm signals."],
      ["Access control and checkpoints (NQ.T1) (SG.8)","Layout, roles (searcher, cover, talker, supervisor), checking people and vehicles, handling refusals, and using the escalation ladder. Run role-played scenarios and a force report after each."],
      ["Patrols","Planning, rehearsing, choosing routes, formations, reporting, and returning safely."],
      ["Escorts and supply runs","Protecting people and supplies on the move: vehicle spacing, communication, halts, and breakdown drills."],
      ["Quick reaction force","Responding to a call from a post, staying ready, loading out, and handing over."],
      ["Casualty scenarios (NQ.F7) (SG.4)","Run care under fire, three-casualty scenarios, and MIST handoffs. Add noise and time pressure a little at a time."],
      ["Leadership under stress (NQ.L2) (SG.7)","Each trainee leads a 20-minute scenario in which the mission changes. After each, run an after-action review."],
      ["Tactical decision board (NQ.T2) (SG.8)","Teach the tabletop plan template. Trainees write plans in 20 minutes and defend them to a panel. Hold the interview last."],
      ["Dealing with civilians","Crowds, refugees, and desperate or hostile people. Treat children and the injured with care, detain only when necessary, treat detainees humanely, and hand them over."]
     ],
     exit:["NQ.M2, NQ.F7, NQ.L1, NQ.L2, NQ.T1 and NQ.T2 passed.","Team completes a full scenario covering a checkpoint, a perimeter, a quick-reaction call, and a casualty.","Every operator uses the escalation ladder correctly and without prompting.","Zero safety violations."] },
   { id:"fg-5", code:"FG.5", title:"Evaluation & Certification", when:"Weeks 11–12",
     goal:"Prove it, then keep proving it.",
     lessons:[
      ["Final exercise","A multi-hour scenario that covers every phase, with role-players, simulation weapons, surprises, and safety officers throughout."],
      ["Cold qualification","Run NQ.S1, NQ.S2, NQ.F1 to NQ.F6, NQ.N1, and NQ.R1 with no warm-up."],
      ["Selection gates (NQ.P1, NQ.P2, NQ.N2)","Held on separate days with medical clearance, a safety vehicle, and a lifeguard. They are pass or fail. Operators who fail get one retest after the stated wait."],
      ["Written and oral checks (SG.1 to SG.12)","Every operator takes the quiz on every deck and must pass NQ.R2 from memory. The NQ.T2 board and interview are held for every operator."],
      ["Peer feedback","Teammates rate each other on reliability, communication, and judgment."],
      ["Sign-off","Two instructors sign off each operator. Anyone who falls short gets targeted retraining, unless the problem is safety."],
      ["Sustainment","Weekly drills, a monthly team exercise, and regular re-qualification, with rest built in. Operators review the study decks every month."]
     ],
     exit:["All required drills in NQ.S1, NQ.S2, NQ.F1 to NQ.F6, NQ.N1, and NQ.R1 passed cold.","NQ.P1, NQ.P2, and NQ.N2 passed.","NQ.R2 passed from memory.","Final exercise passed with two instructor sign-offs."] }
  ],
  fitness: [
    ["Week 0","Baseline: max strict pull-ups, max push-ups, 1.5-mile run, 100-meter swim, and a 2-mile ruck with 20 pounds. Record every result."],
    ["Weeks 1 to 4","3 runs a week (one easy, one 6 by 400 meters, one long and steady at 3 to 4 miles). One ruck a week of 2 to 3 miles with 15 to 25 pounds. Pull-up and push-up sets on 3 days at about half of max. Two swim sessions of 20 minutes."],
    ["Weeks 5 to 8","Add a tempo run. Long run to 5 miles. 6 to 8 sprints of 100 meters weekly. Ruck 4 miles with 30 to 35 pounds. Pull-up and push-up ladders. Swim 100 meters in uniform with a lifeguard."],
    ["Weeks 9 to 12","Ruck to 8 miles, then 12 miles with 45 pounds, one long ruck every one to two weeks. Run 5 miles at test pace. Test 1.5-mile pace and 300-meter sprint weekly. Taper the last week and rest before the gates."],
    ["Every week","Add no more than about 10 percent. Take at least one rest day. Check feet daily. Stop for heat illness, sharp pain, or dizziness."]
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
    "Simulation weapons are clearly marked so they cannot be mistaken for real ones.",
    "Medical clearance and a safety vehicle are required for every run, ruck, and swim test. Watch for heat illness and stop anyone who shows signs."
  ]
};

// ---- Added qualification sets. Standards are drawn from published law-enforcement tactical team (SWAT), FBI / FBI HRT, and Army Special Forces selection material; the numbers are set by N-9. ----
SHOOTING.push({ code:"NQ.S.A", title:"Barricade, Low-Light & Selection Extension",
  intro:"NQ.S.A extends the NQ.S courses. It follows how law enforcement tactical teams select shooters: a harder course than normal qualification, shooting from cover, shooting in low light, shooting through a doorway, and a scored run after practice runs. You must hold a pass on NQ.S1 to NQ.S4 before you attempt NQ.S.A." + retest("S.A"),
  drills:[
    {n:"Barricade: Standing", d:"15", c:"Behind a barricade, standing:", t:"Fire 2 incapacitating shots around the left side of cover, then 2 around the right side, exposing only what you need, within 6 seconds."},
    {n:"Barricade: Kneeling", d:"15", c:"Behind a barricade, kneeling:", t:"Fire 3 incapacitating shots around the edge of cover within 5 seconds."},
    {n:"Timed Head Shot", d:"10", c:"Starting at low ready:", t:"Fire 1 incapacitating head shot within 2 seconds."},
    {n:"Timed High-Chest Shots", d:"15", c:"Starting at low ready:", t:"Fire 2 incapacitating high-chest shots within 3 seconds."},
    {n:"No-Shoot Discrimination", d:"7", c:"With 1 threat target and 1 no-shoot target presented together:", t:"Fire 2 incapacitating shots at the threat target and no shots at the no-shoot target within 4 seconds."},
    {n:"Doorway Move and Shoot", d:"10", c:"Starting 5 meters back from a doorway with a target beyond it:", t:"Advance to the doorway, scan, and fire 2 incapacitating shots at the target from outside the frame within 8 seconds."},
    {n:"Low-Light Engagement", d:"10", c:"In low light, with a weapon light and a no-shoot target present:", t:"Light the area, positively identify the threat, and fire 2 incapacitating shots at it within 5 seconds, with no shots at the no-shoot target."},
    {n:"Low-Light Reload", d:"10", c:"In low light, with 1 round chambered and another loaded magazine staged:", t:"Fire 1 incapacitating shot, reload, and fire 1 incapacitating shot within 8 seconds."},
    {n:"Selection Run", l:"3x", u:"RUNS", b:"3 RUNS", t:"Fire the whole required NQ.S1 to NQ.S4 course three times in one session. The first two runs are familiarization. Every required drill must pass on the third, scored run."}
  ]});

FIRSTAID.push({ code:"NQ.F7", letter:"ALL", title:"Casualty Scenario Assessment",
  intro:"The scenario assessment tests all of MARCHE together under stress, the way Special Forces selection and law enforcement tactical medicine courses do, with a scenario instead of single skills. You must hold a pass on NQ.F1 to NQ.F6 before you attempt NQ.F7." + retest("F7"),
  drills:[
    {n:"Care Under Fire", c:"With a casualty bleeding from a limb, and simulated fire:", t:"Return fire or take cover, apply a tourniquet to the casualty, and move them to cover within 3 minutes."},
    {n:"Three-Casualty Scenario", c:"With 3 simulated casualties (a bleeding limb, a blocked airway, and a chest wound):", t:"Triage the casualties, treat them in MARCHE priority, and radio a 9-line MEDEVAC request within 12 minutes."},
    {n:"MIST Handoff", c:"With a casualty you have just treated:", t:"Give the next responder a MIST report (mechanism, injury, signs and symptoms, treatment) within 45 seconds."},
    {n:"Self-Aid Then Buddy-Aid", c:"With a simulated wound on yourself and a second casualty nearby:", t:"Stop your own bleeding first, then treat the other casualty and report both within 5 minutes."}
  ]});

const PHYSICAL = [
 { code:"NQ.P1", title:"Strength & Sprint Gate (FBI Order)",
   intro:"Run the four required events in this order with no more than 5 minutes of rest between events, the same order the FBI Physical Fitness Test uses. Failing any one event fails the gate. Pull-ups are strict, with no kipping or swinging. Push-ups are continuous with the chest a fist-width from the ground and the body straight. The extra events are the Hostage Rescue Team benchmark." + retest("P1"),
   drills:[
    {n:"Pull-Ups", l:"10", u:"REPS", b:"10+ REPS", t:"Perform at least 10 continuous, strict pull-ups from a dead hang with your chin over the bar."},
    {n:"300-Meter Sprint", l:"300", u:"METERS", t:"Sprint 300 meters in under 48 seconds."},
    {n:"Push-Ups", l:"50", u:"REPS", b:"50+ REPS", t:"Perform at least 50 continuous push-ups, untimed, without resting on the ground."},
    {n:"1.5-Mile Run", l:"1.5", u:"MILES", b:"&le; 10:30", t:"Run 1.5 miles in 10 minutes 30 seconds or less, without walking."},
    {n:"HRT Pull-Ups", l:"20", u:"REPS", b:"20+ REPS", extra:1, t:"Perform at least 20 continuous, strict pull-ups."},
    {n:"HRT Push-Ups", l:"75", u:"REPS", b:"75+ REPS", extra:1, t:"Perform at least 75 continuous push-ups, untimed."},
    {n:"HRT 2-Mile Run", l:"2", u:"MILES", b:"&lt; 13:00", extra:1, t:"Run 2 miles in under 13 minutes, without walking."}
   ]},
 { code:"NQ.P2", title:"Endurance & Water Gate (Special Forces Order)",
   intro:"Special Forces selection removes people with long runs and rucks, and the instructors do not tell you the distance beforehand. The ruck pace of 15 minutes per mile with a 45-pound ruck over 12 miles is the published Special Forces standard. Ruck weight does not include water. Every ruck event needs a safety vehicle, water, and an observer with first aid training. Every swim event needs a lifeguard. Get medical clearance first, and stop at any sign of heat illness." + retest("P2"),
   drills:[
    {n:"5-Mile Run", l:"5", u:"MILES", b:"&le; 40:00", t:"Run 5 miles in 40 minutes or less, without walking."},
    {n:"4-Mile Ruck", l:"4", u:"MILES", b:"&le; 52:00", c:"With a 35-pound ruck:", t:"Cover 4 miles in 52 minutes or less, walking or running."},
    {n:"12-Mile Ruck", l:"12", u:"MILES", b:"&le; 3:00:00", c:"With a 45-pound ruck:", t:"Cover 12 miles in 3 hours or less, with no help and no dropped gear."},
    {n:"Uniform Swim", l:"100", u:"METERS", b:"NO STOPS", c:"In boots and uniform:", t:"Swim 100 meters without stopping, touching the bottom, or using flotation, and finish calm and under control."},
    {n:"HRT 4-Mile Ruck", l:"4", u:"MILES", b:"&le; 48:00", extra:1, c:"With a 35-pound ruck:", t:"Cover 4 miles in 48 minutes or less."},
    {n:"HRT 200-Meter Swim", l:"200", u:"METERS", b:"&lt; 5:00", extra:1, t:"Swim 200 meters in under 5 minutes."},
    {n:"20-Foot Rope Climb", l:"20", u:"FEET", b:"PASS / FAIL", extra:1, t:"Climb a 20-foot rope to the top and touch the marker."}
   ]}
];

const NAVQ = [
 { code:"NQ.N1", title:"Map & Compass Knowledge",
   intro:"Special Forces selection drops more people at land navigation than at any other event, so N-9 treats it as a hard gate. You use a paper map, a compass, and a pace count. GPS, phones, and watch altimeters are not allowed on any NQ.N test." + retest("N1"),
   drills:[
    {n:"Read a Grid", l:"8", u:"DIGIT", t:"Given a map and a marked point, state its 8-digit grid to within 10 meters within 60 seconds."},
    {n:"Plot a Grid", l:"8", u:"DIGIT", t:"Given an 8-digit grid, mark the point on the map to within 10 meters within 60 seconds."},
    {n:"Azimuth and Distance", l:"2", u:"POINTS", t:"Given two points on the map, find the grid azimuth to within 3 degrees and the distance to within 5 percent within 3 minutes."},
    {n:"Declination", l:"G-M", u:"CONVERT", t:"Convert a grid azimuth to a magnetic azimuth using the map's declination diagram, and set it on the compass, within 2 minutes."},
    {n:"Pace Count", l:"100", u:"METERS", t:"Walk a measured 100-meter course three times and state your pace count, then walk 400 meters by pace count and finish within 20 meters of the end point."},
    {n:"Terrain Association", l:"6", u:"FEATURES", t:"Name the hilltop, ridge, saddle, valley, draw, and spur marked on the map from the contour lines, 6 of 6 correct."},
    {n:"Resection", extra:1, l:"2", u:"BEARINGS", t:"Fix your position by shooting azimuths to two known landmarks and plotting them, to within 100 meters, within 10 minutes."}
   ]},
 { code:"NQ.N2", title:"Land Navigation Practical",
   intro:"Practical courses are pass or fail. You score points by finding the marked locations. Every candidate carries water, a whistle, and a way to call the safety officer, and has a safety bearing back to a known road." + retest("N2"),
   drills:[
    {n:"Route Plan", l:"PLAN", u:"WRITTEN", c:"Before each course, with your map and assigned points:", t:"Write your route plan with azimuths, distances, a handrail or catching feature for each leg, and a safety bearing, and file it with the safety officer."},
    {n:"Day Course", l:"4/5", u:"POINTS", b:"&le; 4 HR", c:"With a map, compass, and 5 assigned points 400 to 1,200 meters from the start:", t:"Find at least 4 of the 5 points within 4 hours."},
    {n:"Night Course", l:"3/4", u:"POINTS", b:"&le; 3 HR", c:"After dark, with a map, compass, and 4 assigned points, using only a red or filtered light to read the map:", t:"Find at least 3 of the 4 points within 3 hours."},
    {n:"Course Under Load", l:"4/5", u:"POINTS", b:"&le; 4 HR", extra:1, c:"With a 35-pound ruck on the day course:", t:"Find at least 4 of the 5 points within 4 hours."}
   ]}
];

const MOVEMENTQ = [
 { code:"NQ.M1", title:"Fire Team Movement",
   intro:"These are team drills graded by an instructor. A team is four people: a team leader and three operators. Movement standards follow Special Forces and military small-unit tactics. Any muzzle pointed at a teammate fails the drill. Use inert or simulated weapons." + retest("M1"),
   drills:[
    {n:"Wedge and File", l:"100", u:"METERS", c:"As a four-person team:", t:"Move 100 meters in a wedge, change to a file on command, and change back to a wedge, with about 10 meters between operators, every operator covering an assigned sector, and no muzzle crossing a teammate, within 3 minutes."},
    {n:"Bounding Overwatch", l:"200", u:"METERS", c:"As a four-person team:", t:"Cover 200 meters with one pair moving and the other pair covering, using at least 3 bounds with no gap in overwatch and a call of 'set' at each stop, within 6 minutes."},
    {n:"Break Contact", l:"50", u:"METERS", c:"On the command 'contact' with a simulated threat:", t:"Return simulated fire, then break contact by pairs bounding rearward 50 meters to cover, and report the contact by radio, within 90 seconds."},
    {n:"Danger Area Crossing", l:"1", u:"CROSSING", extra:1, c:"At a road or open gap:", t:"Halt, post security on both sides, cross by pairs, and re-form the team on the far side within 4 minutes."}
   ]},
 { code:"NQ.M2", title:"Room Entry & Clearing",
   intro:"These drills follow law enforcement tactical team entry training. Operators work in pairs and stacks, and every room is cleared without shooting a no-shoot or a teammate. Use inert or simulated weapons and a safety officer for every drill." + retest("M2"),
   drills:[
    {n:"Corner and Doorway Pie", l:"1", u:"DOORWAY", c:"Standing outside a doorway:", t:"Slice the room using angles and name every threat, no-shoot, and obstacle you can see before entering, within 90 seconds."},
    {n:"Two-Person Entry", l:"2", u:"PERSON", c:"As a pair at a closed door:", t:"Enter and clear an empty room, split to cover both corners, call 'clear', and report within 90 seconds with no muzzle crossing."},
    {n:"Four-Person Stack", l:"4", u:"PERSON", c:"As a team at a door of a structure with a hallway and two rooms:", t:"Stack, enter, clear every room, and call 'clear' within 6 minutes."},
    {n:"Threat Discrimination", l:"3", u:"TARGETS", c:"With 1 threat and 2 no-shoot targets in the room:", t:"Fire only on the threat with incapacitating shots, with no shots at the no-shoot targets, within 8 seconds of entering."},
    {n:"Hold and Secure", l:"1", u:"BUILDING", c:"After clearing the structure:", t:"Assign sectors, post security, and report 'building secure' with the number of rooms cleared and any casualties within 2 minutes."}
   ]},
 { code:"NQ.M3", title:"Signals & Sector Coverage",
   intro:"Hand signals work when radios do not and when noise would give you away." + retest("M3"),
   drills:[
    {n:"Hand Signals", l:"10", u:"SIGNALS", t:"Give and correctly obey 10 hand signals, including halt, freeze, enemy, danger area, rally, and move out, 10 of 10 correct."},
    {n:"Sector Coverage", l:"4", u:"PERSON", c:"As a team moving 100 meters in a wedge:", t:"Have each operator name their assigned sector and call out a placed marker in it, with no sector uncovered at any point, within 3 minutes."}
   ]}
];

const RADIOQ = [
 { code:"NQ.R1", title:"Radio Procedure",
   intro:"Radio procedure keeps messages short, clear, and safe. Every drill is tested by voice, with no notes." + retest("R1"),
   drills:[
    {n:"Radio Check", l:"1", u:"CHECK", c:"With a radio and a call sign list:", t:"Make a radio check with correct call signs and the procedure words 'over' and 'out' used correctly, never together, within 15 seconds."},
    {n:"Phonetic Alphabet and Numbers", l:"10", u:"WORDS", t:"Spell 10 given words with the phonetic alphabet and read an 8-digit grid aloud digit by digit, saying 9 as 'niner', with no errors."},
    {n:"Procedure Words", l:"8", u:"WORDS", t:"State the meaning of 'roger', 'say again', 'wait out', 'break', 'out', 'over', 'wilco', and 'standby', 8 of 8 correct."},
    {n:"Radio Security", l:"5", u:"RULES", t:"State 5 rules for keeping a radio net secure, including no names, no plans in the clear, and keeping transmissions short."},
    {n:"PACE Plan", l:"4", u:"LEVELS", extra:1, t:"Build a Primary, Alternate, Contingency, and Emergency communications plan for a patrol within 3 minutes."}
   ]},
 { code:"NQ.R2", title:"Reports & Requests",
   intro:"These reports are standard military formats. You must know each from memory and send it on a radio with a partner who writes it down. The first five lines of a MEDEVAC request are the most important and must be sent first. The remaining lines can follow while the vehicle is on its way." + retest("R2"),
   drills:[
    {n:"9-Line MEDEVAC: Recite", l:"9", u:"LINES", t:"Recite the nine lines of the MEDEVAC request in order, with the code letters for precedence, equipment, patient type, security, and marking, 9 of 9 correct."},
    {n:"9-Line MEDEVAC: Transmit", l:"9", u:"LINES", c:"With a written casualty scenario and a radio:", t:"Transmit a complete MEDEVAC request with lines 1 to 5 first and 'break' between lines, correct in every line, within 90 seconds."},
    {n:"MIST Report", l:"4", u:"ITEMS", c:"With a casualty scenario:", t:"Send a MIST report for the mechanism of injury, the injuries, the signs and symptoms, and the treatment given, within 45 seconds."},
    {n:"SALUTE Report", l:"6", u:"ITEMS", c:"With a described enemy or threat sighting:", t:"Send a SALUTE report for size, activity, location, unit, time, and equipment, correct in every item, within 60 seconds."},
    {n:"Call for Fire: Recite", l:"CFF", u:"ELEMENTS", t:"Recite the six elements of a call for fire in order: observer identification, warning order, target location, target description, method of engagement, and method of fire and control, and say which are sent in each of the three transmissions."},
    {n:"Call for Fire: Transmit", l:"CFF", u:"MISSION", c:"With a practice scenario, a fictional grid, and a described target:", t:"Transmit a complete call for fire including one correction (add or drop, left or right, in meters) and fire for effect, with the required elements and no errors, within 3 minutes."},
    {n:"SITREP", l:"1", u:"REPORT", c:"With a described situation:", t:"Send a situation report covering what is happening, where, who is affected, what you are doing, and what you need, within 60 seconds."},
    {n:"CASEVAC vs MEDEVAC", extra:1, l:"2", u:"TERMS", t:"Explain the difference between MEDEVAC and CASEVAC and when you would use each, within 60 seconds."}
   ]}
];

const LEADERQ = [
 { code:"NQ.L1", title:"Orders & Briefings",
   intro:"A leader who cannot give a clear order cannot lead. Both briefings are delivered to a real team who then repeat the plan back." + retest("L1"),
   drills:[
    {n:"Warning Order", l:"WARNO", u:"ORDER", c:"With a described mission:", t:"Brief a fire team on the situation, the mission, the general instructions, and the timeline within 3 minutes."},
    {n:"Five-Paragraph Order", l:"5", u:"PARAGRAPHS", c:"With a described 2-hour security patrol:", t:"Brief the situation, mission, execution, sustainment, and command and signal, state your intent, and answer 5 questions from the team, within 10 minutes."},
    {n:"Back-Brief", l:"4", u:"PERSON", c:"After giving an order:", t:"Have each team member repeat their own task and the plan, and correct any error, within 3 minutes."},
    {n:"Troop Leading Procedures", extra:1, l:"8", u:"STEPS", t:"State the eight troop leading steps in order: receive the mission, issue a warning order, make a tentative plan, start movement, reconnoiter, complete the plan, issue the order, supervise."}
   ]},
 { code:"NQ.L2", title:"Command Under Stress",
   intro:"These assessments put you in charge of a team under time pressure and watch what you do when the plan changes." + retest("L2"),
   drills:[
    {n:"Lead a Scenario", l:"20", u:"MINUTES", c:"With a four-person team and a 20-minute scenario in which the mission changes halfway:", t:"Give your orders by voice and radio, keep every team member accounted for, adapt the plan, and report the result."},
    {n:"Accountability", l:"4", u:"PERSON", c:"At any halt during a scenario:", t:"Account for every person and every piece of equipment, and report 'all accounted for' or exactly who or what is missing, within 60 seconds."},
    {n:"After-Action Review", l:"AAR", u:"REVIEW", c:"After a scenario:", t:"Lead the team through what was planned, what happened, why, what to sustain, and what to fix, within 15 minutes."}
   ]}
];

const JUDGEQ = [
 { code:"NQ.T1", title:"Use of Force",
   intro:"Special Forces and law enforcement selections both judge decisions, not only skills. The rule here is that you use no more force than the threat requires, and that you can explain why. The escalation ladder is shout, show, shove, shoot, and deadly force is only for a threat to life." + retest("T1"),
   drills:[
    {n:"The Escalation Ladder", l:"4", u:"STEPS", t:"Explain shout, show, shove, and shoot, and give an example of when each is justified, within 2 minutes."},
    {n:"Priorities of Safety", l:"4", u:"ORDER", t:"State the priorities of safety in order: hostages and victims, bystanders, the team, then the subject, and explain how this changes what you do first."},
    {n:"Force Scenarios", l:"6", u:"SCENARIOS", c:"With six role-play scenarios of rising and falling threat:", t:"Use no more force than the threat requires in all 6 scenarios, with no deadly force against a non-lethal threat."},
    {n:"De-Escalation at a Checkpoint", l:"1", u:"SCENARIO", c:"With a hostile role-player at a checkpoint:", t:"Calm the situation and resolve it without force within 3 minutes."},
    {n:"Force Report", l:"1", u:"REPORT", c:"After a force scenario:", t:"Write a report covering the threat, your warnings, the force you used, and why, with witnesses, within 10 minutes."}
   ]},
 { code:"NQ.T2", title:"Tactical Decision Board",
   intro:"The board follows law enforcement tactical team selection, which uses a tabletop exercise and an interview. The panel vote on the interview must be unanimous." + retest("T2"),
   drills:[
    {n:"Tabletop Exercise", l:"1", u:"SCENARIO", c:"With a written scenario such as a blocked supply convoy or a barricaded person:", t:"Write a plan with objectives, priorities of safety, resources, options, and abort criteria, then defend it to a panel, within 20 minutes."},
    {n:"Decision Cycle", l:"5", u:"INJECTS", c:"With 5 changes to the situation from an instructor:", t:"Narrate observe, orient, decide, and act for each change, and make each decision within 10 seconds."},
    {n:"Panel Interview", l:"3", u:"PANEL", t:"Answer a panel of three on your motives, judgment, honesty, teamwork, and past failures, and win a unanimous vote."}
   ]}
];

// Every qualification set the Qualification page offers
const QUALS = {
  shooting: { title:"Shooting Qualifications",   crumb:"Shooting",  code:"NQ.S", eyebrow:"Range standards", sections:SHOOTING },
  firstaid: { title:"First Aid Qualifications",  crumb:"First Aid", code:"NQ.F", eyebrow:"MARCHE",
              blurb:"First aid qualifications follow the MARCHE sequence, which is the order to treat life threats: Massive hemorrhage, Airway, Respiration, Circulation, Head injury and Hypothermia, and Everything else.",
              sections:FIRSTAID },
  physical: { title:"Physical Qualifications", crumb:"Physical", code:"NQ.P", eyebrow:"Selection gates",
              blurb:"These standards are set by N-9 from the FBI Physical Fitness Test event order, published Hostage Rescue Team preparation benchmarks, and the runs, rucks, and swims used in Special Forces selection. Every event is pass or fail. Get medical clearance before any attempt, and never do a ruck or swim event alone.",
              sections:PHYSICAL },
  nav: { title:"Land Navigation Qualifications", crumb:"Navigation", code:"NQ.N", eyebrow:"Selection gates",
              blurb:"Land navigation is the hardest gate. It is where Special Forces selection removes the most candidates. Paper map, compass, and pace count only.",
              sections:NAVQ },
  movement: { title:"Movement & Teamwork Qualifications", crumb:"Movement", code:"NQ.M", eyebrow:"Team standards",
              blurb:"Team drills graded by an instructor, based on law enforcement tactical team entry training and Special Forces small-unit movement. Use inert or simulated weapons and a safety officer.",
              sections:MOVEMENTQ },
  radio: { title:"Radio & Reports Qualifications", crumb:"Radio", code:"NQ.R", eyebrow:"Communications",
              blurb:"Real knowledge of the standard formats: radio procedure, MEDEVAC requests, MIST, SALUTE, SITREP, and calls for fire. You must know these from memory.",
              sections:RADIOQ },
  leadership: { title:"Leadership Qualifications", crumb:"Leadership", code:"NQ.L", eyebrow:"Command",
              blurb:"Orders, briefings, and command under stress, using military order formats and after-action reviews.",
              sections:LEADERQ },
  judgment: { title:"Tactical Judgment Qualifications", crumb:"Judgment", code:"NQ.T", eyebrow:"Selection board",
              blurb:"Use of force, decisions under pressure, and a panel interview, modeled on law enforcement tactical team selection.",
              sections:JUDGEQ }
};
// ---- Study Guide: reference sheets and question decks. Edit here. ----
// Each deck: ref = reference sections (rows = a table, list = bullets, p = paragraph); cards = [question, answer].
const STUDY = [
 { id:"sg1", code:"SG.1", title:"9-Line MEDEVAC", quals:"NQ.R2, NQ.F7",
   blurb:"The standard request for a medical evacuation. Know it from memory. Lines 1 to 5 are the most important, so send them first and send lines 6 to 9 while the vehicle is on its way.",
   ref:[
    {h:"The nine lines", cols:["Line","Item","What you say"], rows:[
      ["1","Location of the pickup site","Grid of the landing zone or pickup site, 8 digits. This is where the vehicle will come, which may not be where the injury happened."],
      ["2","Radio frequency, call sign, and suffix","The frequency you are on, your call sign, and the suffix if one is used."],
      ["3","Number of patients by precedence","A Urgent, B Urgent-Surgical, C Priority, D Routine, E Convenience. Say the number, then the letter: 'one Alpha, two Charlie'."],
      ["4","Special equipment required","A None, B Hoist, C Extraction equipment, D Ventilator."],
      ["5","Number of patients by type","L Litter (cannot walk), A Ambulatory (can walk or sit). 'One Lima, two Alpha'."],
      ["6","Security at the pickup site","Wartime: N No enemy, P Possibly enemy, E Enemy in area (approach with caution), X Enemy in area (armed escort required). Peacetime: the number and type of wound, injury, or illness."],
      ["7","Method of marking the pickup site","A Panels, B Pyrotechnic signal, C Smoke signal, D None, E Other."],
      ["8","Patient nationality and status","A US military, B US civilian, C Non-US military, D Non-US civilian, E Enemy prisoner of war."],
      ["9","Contamination or terrain","Wartime: N Nuclear, B Biological, C Chemical. Peacetime: a description of the terrain at the pickup site."]
    ]},
    {h:"Precedence: how fast", cols:["Code","Name","Meaning"], rows:[
      ["A","Urgent","Must be evacuated as soon as possible, within 2 hours, to save life, limb, or eyesight."],
      ["B","Urgent-Surgical","Same urgency as A, and the patient must go to a facility that can do surgery, within 2 hours."],
      ["C","Priority","Needs evacuation within 4 hours or the condition may worsen to urgent."],
      ["D","Routine","Can wait, within 24 hours."],
      ["E","Convenience","Evacuate when it suits the vehicle, not a medical need."]
    ]},
    {h:"How to send it", list:[
      "Make the scene safe first. Return fire or take cover, then treat life threats with MARCHE (SG.4), then call.",
      "Write the nine lines on paper or your forearm before you key the radio.",
      "Send lines 1 to 5 first, with 'break' between lines. Lines 6 to 9 can follow once the vehicle is moving.",
      "Read the lines slowly. Say numbers as digits and use the radio number words (SG.2).",
      "Expect a read-back. Correct any error immediately.",
      "If the radio fails, move to the next step of your PACE plan (SG.2)."
    ]},
    {h:"Example (fictional grid)", p:"'Medevac, this is Alpha Two, nine-line medevac, over.' ... 'Line one, grid four three two one, eight seven five seven. Break. Line two, frequency four five point two, call sign Alpha Two. Break. Line three, one Alpha. Break. Line four, Alpha. Break. Line five, one Lima. Over.'"},
    {h:"MEDEVAC and CASEVAC", list:[
      "MEDEVAC uses a dedicated, marked medical vehicle with medical staff to care for the patient on the way.",
      "CASEVAC uses any available vehicle that is not a dedicated medical vehicle, often without medical staff, so it carries the casualty away faster but with less care on the way."
    ]},
    {h:"N-9 adaptation", p:"N-9 normally uses the wartime codes for line 6 whenever a threat is possible, and the terrain description for line 9 unless contamination is a real possibility."}
   ],
   cards:[
    ["What is line 1 of the 9-line MEDEVAC?","Location of the pickup site."],
    ["What is line 2?","Radio frequency, call sign, and suffix."],
    ["What is line 3?","Number of patients by precedence."],
    ["What is line 4?","Special equipment required."],
    ["What is line 5?","Number of patients by type."],
    ["What is line 6?","Security at the pickup site (wartime), or number and type of wound, injury, or illness (peacetime)."],
    ["What is line 7?","Method of marking the pickup site."],
    ["What is line 8?","Patient nationality and status."],
    ["What is line 9?","NBC contamination (wartime), or terrain description of the pickup site (peacetime)."],
    ["Which lines do you send first?","Lines 1 to 5. Lines 6 to 9 can follow while the vehicle is on its way."],
    ["Precedence A means:","Urgent. Evacuate as soon as possible, within 2 hours, to save life, limb, or eyesight."],
    ["Precedence B means:","Urgent-Surgical. Same urgency as A, and the patient needs a facility that can do surgery. Within 2 hours."],
    ["Precedence C means:","Priority. Within 4 hours."],
    ["Precedence D means:","Routine. Within 24 hours."],
    ["Precedence E means:","Convenience. Evacuate when it suits the vehicle."],
    ["Line 4 code A means:","None."],
    ["Line 4 code B means:","Hoist."],
    ["Line 4 code C means:","Extraction equipment."],
    ["Line 4 code D means:","Ventilator."],
    ["Line 5: what does L mean?","Litter patient (cannot walk)."],
    ["Line 5: what does A mean?","Ambulatory patient (can walk or sit)."],
    ["Line 6 code N means:","No enemy troops in the area."],
    ["Line 6 code P means:","Possibly enemy troops in the area."],
    ["Line 6 code E means:","Enemy troops in the area. Approach with caution."],
    ["Line 6 code X means:","Enemy troops in the area. Armed escort required."],
    ["Line 7 code A means:","Panels."],
    ["Line 7 code B means:","Pyrotechnic signal."],
    ["Line 7 code C means:","Smoke signal."],
    ["Line 7 code D means:","None."],
    ["Line 8 code A means:","US military."],
    ["Line 8 code E means:","Enemy prisoner of war."],
    ["Line 9 codes N, B, and C mean:","Nuclear, Biological, Chemical."],
    ["What is the difference between MEDEVAC and CASEVAC?","MEDEVAC uses a dedicated, marked medical vehicle with medical staff. CASEVAC uses any available vehicle, usually without medical staff."],
    ["What do you do before you call in a MEDEVAC?","Make the scene safe, treat life threats with MARCHE, then write the lines and call."],
    ["Why say 'break' between lines?","It separates the lines so the receiver can write each one down and so you can tell where each line ends."]
   ]},

 { id:"sg2", code:"SG.2", title:"Radio Procedure", quals:"NQ.R1",
   blurb:"Short, clear, safe messages. These words and numbers are the same for everyone, so learn them exactly.",
   ref:[
    {h:"Call format", list:[
      "Say who you are calling first, then who you are: 'Alpha Two, this is Alpha Six.'",
      "Then the message, then 'over' if you expect a reply, or 'out' if you do not.",
      "Think before you key the radio, press the button, wait a second, then speak.",
      "Keep messages short. If it is long, break it into parts and say 'break' between them."
    ]},
    {h:"Procedure words", cols:["Word","Meaning"], rows:[
      ["Roger","I received your message and understood it. It does not mean yes."],
      ["Wilco","I will comply. It includes 'roger', so never say 'roger wilco'."],
      ["Say again","Repeat your last message. Do not say 'repeat'."],
      ["Over","I am finished and expect a reply."],
      ["Out","I am finished and expect no reply. Never say 'over and out' together."],
      ["Wait","I must pause for a few seconds."],
      ["Wait out","I must pause for longer than a few seconds, and I will call you back."],
      ["Break","Separates one part of a message from another."],
      ["Correction","I made an error. I will say it again correctly."],
      ["Read back","Repeat my message back to me exactly."],
      ["Radio check","How well do you hear me?"],
      ["Affirmative / Negative","Yes / No. Say these instead of 'yes' or 'no' on the radio."]
    ]},
    {h:"Phonetic alphabet", cols:["Letters","Words"], rows:[
      ["A B C D","Alfa, Bravo, Charlie, Delta"],
      ["E F G H","Echo, Foxtrot, Golf, Hotel"],
      ["I J K L","India, Juliett, Kilo, Lima"],
      ["M N O P","Mike, November, Oscar, Papa"],
      ["Q R S T","Quebec, Romeo, Sierra, Tango"],
      ["U V W X","Uniform, Victor, Whiskey, X-ray"],
      ["Y Z","Yankee, Zulu"]
    ]},
    {h:"Numbers", p:"Say every digit on its own, in plain words. The one change that matters is 9, which is said 'niner' so it is not mistaken for 'five' or 'nein'. Everything else is said normally. Grids are read digit by digit, so grid 4321 8757 is 'four three two one, eight seven five seven', and 9 in a grid, such as 4309, is 'four three zero niner'. Times use the 24-hour clock, digit by digit: 0930 is 'zero niner three zero hours'. Frequencies use 'point': 45.2 is 'four five point two'."},
    {h:"Radio check", p:"'Alpha Two, this is Alpha Six, radio check, over.' Reply: 'Alpha Six, this is Alpha Two, loud and clear, over.' Other replies: 'weak but readable' and 'unreadable'."},
    {h:"Radio security", list:[
      "Assume someone is listening.",
      "Do not use real names, unit strengths, or plans in the clear.",
      "Keep each message short. Long transmissions are easy to find.",
      "Use call signs, brevity words, and codes.",
      "Do not say anything on the radio that you would not want the other side to hear."
    ]},
    {h:"PACE plan", p:"Every patrol or post has four ways to communicate, in order: Primary (for example, the radio), Alternate (a second radio or channel), Contingency (a phone, runner, or light signals), and Emergency (a pyrotechnic, whistle, or a pre-agreed physical signal). Move down the list when a method fails."}
   ],
   cards:[
    ["What does 'Roger' mean?","I received and understood your message. It does not mean yes."],
    ["What does 'Wilco' mean?","I will comply."],
    ["Why never say 'roger wilco'?","Wilco already includes roger."],
    ["What does 'Say again' mean?","Repeat your last message."],
    ["Why say 'say again' instead of 'repeat'?","'Repeat' has another meaning in fire support (fire again), so it can cause errors."],
    ["What does 'Over' mean?","I am finished and I expect a reply."],
    ["What does 'Out' mean?","I am finished and I expect no reply."],
    ["Why never say 'over and out'?","They contradict each other. Over expects a reply and out does not."],
    ["What does 'Wait' mean?","I must pause for a few seconds."],
    ["What does 'Wait out' mean?","I must pause for longer than a few seconds, and I will call you back."],
    ["What does 'Break' mean?","It separates parts of a message."],
    ["What does 'Correction' mean?","I made an error and will say it again correctly."],
    ["What does 'Read back' mean?","Repeat my message back to me exactly."],
    ["Which do you say first, who you are calling or who you are?","Who you are calling, then who you are."],
    ["Say the letters A, B, C, D in the phonetic alphabet.","Alfa, Bravo, Charlie, Delta."],
    ["Say the letters J, Q, X in the phonetic alphabet.","Juliett, Quebec, X-ray."],
    ["Say the letters M, N, O, P in the phonetic alphabet.","Mike, November, Oscar, Papa."],
    ["Say the letters U, V, W, Y, Z in the phonetic alphabet.","Uniform, Victor, Whiskey, Yankee, Zulu."],
    ["How do you say the digit 9 on the radio?","Niner."],
    ["Why is 9 said 'niner'?","So it is not mistaken for 'five' or other words over a noisy radio."],
    ["Which digit is the one that is said differently on the N-9 radio?","9, which is said 'niner'."],
    ["How do you say grid 4321 8757 on the radio?","Four three two one, eight seven five seven."],
    ["How do you say 0930 on the radio?","Zero niner three zero (hours)."],
    ["What are the replies to a radio check?","Loud and clear, weak but readable, or unreadable."],
    ["What does PACE stand for?","Primary, Alternate, Contingency, Emergency."],
    ["Name 3 radio security rules.","No names, no unit strengths or plans in the clear, and keep messages short. Assume someone is listening."],
    ["What should you do before you speak on a radio?","Think, press the button, wait a second, then speak."],
    ["Which words replace 'yes' and 'no' on the radio?","Affirmative and negative."]
   ]},

 { id:"sg3", code:"SG.3", title:"Reports: MIST, SALUTE, SITREP, Call for Fire", quals:"NQ.R2, NQ.F7",
   blurb:"Standard report formats keep every message complete. Learn each format in order so you do not leave out the one thing the other side needs.",
   ref:[
    {h:"MIST (casualty report)", cols:["Letter","Item"], rows:[
      ["M","Mechanism of injury (what happened) and the time of injury."],
      ["I","Injuries found."],
      ["S","Signs and symptoms, including vital signs such as breathing, pulse, and consciousness."],
      ["T","Treatment given so far, including the time of any tourniquet."]
    ]},
    {h:"SALUTE (sighting report)", cols:["Letter","Item"], rows:[
      ["S","Size: how many people or vehicles."],
      ["A","Activity: what they are doing."],
      ["L","Location: where, as a grid or a landmark and direction."],
      ["U","Unit: uniforms, markings, or insignia that show who they are."],
      ["T","Time: when you saw them."],
      ["E","Equipment: weapons, vehicles, and gear."]
    ]},
    {h:"SITREP (situation report)", list:[
      "What is happening, and where.",
      "Who is affected or involved.",
      "What you are doing about it.",
      "What you need, and by when.",
      "Keep it to the point and give the most important item first."
    ]},
    {h:"Contact report", p:"'Contact' followed by direction and distance, for example 'Contact, north, two hundred meters.' This is a quick warning. Follow it with a SALUTE report as soon as you can."},
    {h:"Call for fire: six elements, three transmissions", cols:["Element","What you send"], rows:[
      ["1. Observer identification","Who you are calling and who you are, using call signs. This clears the net."],
      ["2. Warning order","The type of mission: adjust fire (you will correct the rounds), fire for effect (final result right away), suppress, or immediate suppression. It also says how you will give the target location: grid, polar, or shift from a known point. Example: 'Adjust fire, over.'"],
      ["3. Target location","The grid of the target, or the direction and distance from you, or a shift from a known point."],
      ["4. Target description","What the target is: the size and number, the type, the degree of protection, and the status. Example: 'Infantry platoon in the open.'"],
      ["5. Method of engagement (optional)","How you want it attacked, such as 'danger close' if friendly troops are close, and the ammunition."],
      ["6. Method of fire and control (optional)","When to fire, such as 'at my command' or 'time on target'."]
    ]},
    {h:"The three transmissions", list:[
      "First: observer identification and warning order.",
      "Second: target location.",
      "Third: target description, method of engagement, and method of fire and control.",
      "Each is read back by the fire direction center. Correct any error you hear."
    ]},
    {h:"Corrections and ending", list:[
      "After the first rounds land, correct them from your line to the target: 'Direction (to the target), left or right (meters), add or drop (meters)'. Example: 'Direction 2500, left 150, add 100.'",
      "When the rounds are on target, call 'fire for effect'.",
      "'Check firing' means stop firing now. Use it if you realize you sent a wrong correction, then send the right one.",
      "End the mission with a short report of the result, for example 'end of mission, target destroyed'."
    ]},
    {h:"Practice note", p:"N-9 does not use indirect fire. The call-for-fire format is a knowledge standard and is practiced with fictional grids and described targets."}
   ],
   cards:[
    ["What does MIST stand for?","Mechanism of injury, Injuries, Signs and symptoms, Treatment given."],
    ["What does the M in MIST include?","Mechanism of injury (what happened) and the time of injury."],
    ["What does the T in MIST include?","Treatment given, including the time of any tourniquet."],
    ["What does SALUTE stand for?","Size, Activity, Location, Unit, Time, Equipment."],
    ["In SALUTE, what is 'S'?","Size: how many people or vehicles."],
    ["In SALUTE, what is 'A'?","Activity: what they are doing."],
    ["In SALUTE, what is 'L'?","Location: where they are."],
    ["In SALUTE, what is 'U'?","Unit: markings or uniforms showing who they are."],
    ["In SALUTE, what is 'T'?","Time: when you saw them."],
    ["In SALUTE, what is 'E'?","Equipment: weapons, vehicles, and gear."],
    ["What goes in a SITREP?","What is happening, where, who is affected, what you are doing, and what you need."],
    ["What is a contact report?","'Contact' with a direction and distance, followed by a SALUTE report as soon as possible."],
    ["How many elements are in a call for fire?","Six: observer identification, warning order, target location, target description, method of engagement, method of fire and control."],
    ["How many radio transmissions make up a call for fire?","Three."],
    ["What is in the first transmission of a call for fire?","Observer identification and warning order."],
    ["What is in the second transmission of a call for fire?","Target location."],
    ["What is in the third transmission of a call for fire?","Target description, method of engagement, and method of fire and control."],
    ["What are the types of mission in a warning order?","Adjust fire, fire for effect, suppress, and immediate suppression."],
    ["What goes in a target description?","The size and number, the type, the degree of protection, and the status."],
    ["Which elements of a call for fire are optional?","Method of engagement and method of fire and control."],
    ["What does 'at my command' mean?","The observer will tell the guns when to fire."],
    ["How are corrections sent in a call for fire?","From the line to the target: direction, then left or right, then add or drop, in meters."],
    ["What does 'fire for effect' mean?","The rounds are on target, so fire for the final result."],
    ["What does 'check firing' mean?","Stop firing now."],
    ["What do you do if you send a wrong correction?","Say 'check firing', then send the right correction."],
    ["What does 'danger close' mean?","Friendly troops are within the area where the rounds could hit them, so extra care is needed."],
    ["What is the difference between 'adjust fire' and 'fire for effect'?","Adjust fire corrects the rounds first. Fire for effect goes straight to the final result."],
    ["What does 'end of mission' report?","The result, such as target destroyed."]
   ]},

 { id:"sg4", code:"SG.4", title:"First Aid: MARCHE and Casualty Care", quals:"NQ.F1 to NQ.F7",
   blurb:"MARCHE is the order to treat life threats. Do it in this order every time, because the problem that kills fastest comes first. This deck is a study aid. It does not replace a certified course such as Stop the Bleed, a Red Cross first aid course, or a civilian tactical casualty care course, which include hands-on practice with an instructor.",
   ref:[
    {h:"MARCHE", cols:["Letter","Treat","How"], rows:[
      ["M","Massive hemorrhage","Under fire, if you cannot find the wound or there is no time, put the tourniquet on 'high and tight' over clothing and move to cover. Once behind cover, put it directly on the skin 2 to 3 inches above the wound and not over a joint. Tighten until the bleeding stops. Write the time on the casualty. If bleeding is not controlled, put a second tourniquet side by side with the first. For wounds where a tourniquet cannot go, pack the wound with gauze, hold hard pressure for at least 3 minutes, then use a pressure bandage."],
      ["A","Airway","Open the airway with a chin lift, or a jaw thrust if you suspect a neck injury. Insert a lubricated nasopharyngeal airway straight back along the floor of the nose, and do not force it. If you meet resistance, try the other nostril. If the casualty cannot protect the airway and is breathing, place them on their side in the recovery position."],
      ["R","Respiration","Check for breathing and look at the chest. For an open chest wound, apply a vented chest seal as the casualty breathes out. Watch for the breathing getting worse. If it does, lift or remove the seal to let air escape, reassess, and get a trained medic. Needle decompression is an advanced skill for a trained medic and is not an N-9 qualification."],
      ["C","Circulation","Check for signs of shock: fast weak pulse, pale cool clammy skin, and confusion. Control bleeding again, lay the casualty down, and keep them warm."],
      ["H","Head injury and Hypothermia","Check consciousness (Alert, Voice, Pain, Unresponsive). Keep the airway open and monitor. Prevent heat loss by removing wet clothing, insulating from the ground, and covering the head."],
      ["E","Everything else","Check the casualty head to toe. Splint broken bones after checking circulation, movement, and sensation before and after. Cover burns with a dry dressing. Protect eye injuries with a rigid shield and no pressure. Record everything on a casualty card."]
    ]},
    {h:"Phases of care", cols:["Phase","Focus"], rows:[
      ["Care under fire","The threat is still active. Return fire or take cover, stop massive bleeding, and move the casualty to cover. Do nothing else until you are safe."],
      ["Tactical field care","You are behind cover. Work through the whole of MARCHE, check the casualty fully, and prepare to move them."],
      ["Tactical evacuation care","The casualty is on their way to higher care. Keep reassessing, keep warm, and hand over with a MIST report."]
    ]},
    {h:"Triage (several casualties)", cols:["Group","Meaning"], rows:[
      ["Immediate","Life-threatening problems that can be fixed quickly. Treat first."],
      ["Delayed","Serious but can wait a short time."],
      ["Minimal","Minor injuries. The casualty can wait or treat themselves."],
      ["Expectant","Injuries so severe that survival is unlikely with the resources at hand. Treat last, and keep them comfortable."]
    ]},
    {h:"Rules", list:[
      "Treat yourself first if you can still act, because you cannot help anyone if you cannot function.",
      "Reassess after every treatment and again when you move the casualty.",
      "Write the time of every tourniquet on the casualty.",
      "Never remove a tourniquet unless a trained medic tells you to.",
      "Make sure the area is safe for you before you go to a casualty.",
      "Do not remove objects stuck in a wound. Pad around them instead.",
      "Do not give food or drink to a casualty who is not fully alert.",
      "Give a MIST handoff when care changes hands."
    ]}
   ],
   cards:[
    ["What does MARCHE stand for?","Massive hemorrhage, Airway, Respiration, Circulation, Head injury and Hypothermia, Everything else."],
    ["Which MARCHE step comes first and why?","Massive hemorrhage, because bleeding kills faster than any other problem."],
    ["Where do you place a tourniquet?","2 to 3 inches above the wound, directly on the skin, not over a joint."],
    ["How tight should a tourniquet be?","Tight enough to stop the bleeding."],
    ["What do you write on a casualty after a tourniquet?","The time you applied it."],
    ["What if one tourniquet does not stop the bleeding?","Put a second tourniquet side by side with the first."],
    ["When do you pack a wound instead of using a tourniquet?","When the wound is where a tourniquet cannot go, such as the groin, neck, or armpit."],
    ["How long do you hold pressure after packing a wound?","At least 3 minutes."],
    ["How do you open an airway?","Chin lift, or a jaw thrust if a neck injury is suspected."],
    ["Where does a nasopharyngeal airway go?","Into the nostril along the floor of the nose, lubricated."],
    ["When do you use the recovery position?","When the casualty is breathing but cannot protect their own airway."],
    ["What do you apply to an open chest wound?","A vented chest seal, applied as the casualty breathes out."],
    ["What are the signs of shock?","Fast weak pulse, pale cool clammy skin, and confusion."],
    ["What does AVPU stand for?","Alert, Voice, Pain, Unresponsive."],
    ["How do you prevent hypothermia?","Remove wet clothing, insulate from the ground, cover the head, and keep the casualty warm."],
    ["What do you check before and after splinting?","Circulation, movement, and sensation below the injury."],
    ["How do you protect an eye injury?","Cover it with a rigid shield without pressing on the eye."],
    ["How do you treat a burn?","Cover with a dry sterile dressing and keep the casualty warm."],
    ["What are the three phases of tactical casualty care?","Care under fire, tactical field care, and tactical evacuation care."],
    ["What do you do in care under fire?","Return fire or take cover, stop massive bleeding, and move the casualty to cover."],
    ["What are the four triage groups?","Immediate, Delayed, Minimal, Expectant."],
    ["Which triage group is treated first?","Immediate."],
    ["Who removes a tourniquet?","Only a trained medic."],
    ["What do you give when care changes hands?","A MIST handoff."],
    ["Who do you treat first if you are hurt too?","Yourself, if you can still act."]
   ]},

 { id:"sg5", code:"SG.5", title:"Land Navigation", quals:"NQ.N1, NQ.N2",
   blurb:"Paper map, compass, and pace count. Land navigation removes the most candidates in real selection, and the skills are all basic ones done carefully.",
   ref:[
    {h:"Reading grids", list:[
      "Always read right, then up: along the bottom to the line on the left of your point, then up the side.",
      "A standard military map has grid squares 1,000 meters (1 kilometer) wide.",
      "4 digits locates a 1,000 m square. 6 digits locates 100 m. 8 digits locates 10 m.",
      "Use a grid coordinate scale or protractor to read the digits between the lines.",
      "On a 1:50,000 map, 1 centimeter on the map is 500 meters on the ground. On a 1:25,000 map, 1 centimeter is 250 meters."
    ]},
    {h:"Terrain features", cols:["Feature","On the map"], rows:[
      ["Hill","A closed ring of contour lines. High ground."],
      ["Ridge","A line of high ground. U-shaped contours with the closed end pointing downhill."],
      ["Valley","U or V-shaped contours with the open end pointing toward higher ground. Water flows through it."],
      ["Saddle","A low point between two higher points, like the shape of an hourglass."],
      ["Depression","A closed ring of contours with small tick marks pointing in. Low ground."],
      ["Draw","A small valley with no flat floor. V-shaped contours pointing toward higher ground."],
      ["Spur","A short ridge that sticks out from a hill, like a finger. Contours point away from high ground."],
      ["Cliff","Contour lines so close together they touch or merge."]
    ]},
    {h:"Contours", list:[
      "The contour interval is the vertical distance between lines, printed in the map margin.",
      "Every fifth line is thicker and labeled with its elevation. It is an index contour.",
      "Lines close together mean steep ground. Lines far apart mean a gentle slope."
    ]},
    {h:"Azimuths", list:[
      "An azimuth is the angle clockwise from north, 0 to 360 degrees. East is 90, south is 180, west is 270.",
      "Back azimuth: add 180 if the azimuth is under 180, subtract 180 if it is over 180.",
      "Grid azimuths come from the map. Magnetic azimuths come from the compass."
    ]},
    {h:"Declination (grid and magnetic)", cols:["G-M angle","Magnetic to grid","Grid to magnetic"], rows:[
      ["Easterly (magnetic north is to the right of grid north)","Add the G-M angle","Subtract the G-M angle"],
      ["Westerly (magnetic north is to the left of grid north)","Subtract the G-M angle","Add the G-M angle"]
    ]},
    {h:"Checking a conversion", list:[
      "Always sketch the declination diagram from the map margin before you convert.",
      "If magnetic north is to the right of grid north, magnetic azimuths come out smaller than grid azimuths. If it is to the left, they come out larger.",
      "If your answer goes below 0, add 360. If it goes above 360, subtract 360.",
      "Check the answer against the sketch. A wrong sign can walk you in the wrong direction."
    ]},
    {h:"Using the compass", list:[
      "Hold the compass level and away from metal, vehicles, and electronics.",
      "Set the azimuth, then turn your whole body until the needle sits in the orienting mark, and walk toward a landmark on that line.",
      "Pick a distant landmark on your line, walk to it, and then pick another. Do not stare at the compass while you walk."
    ]},
    {h:"Pace count", p:"Measure a 100-meter course and walk it three times, counting each time the same foot hits the ground. Average the three. Your count rises uphill, in rough ground, in the dark, and under load, so keep separate counts or use tally beads to track each 100 meters."},
    {h:"Techniques", list:[
      "Handrail: a long feature, such as a road or stream, that you follow.",
      "Catching feature: a feature beyond your target that tells you you went too far.",
      "Attack point: an easy-to-find feature near the target, from which you take a short, careful leg.",
      "Aiming off: aim deliberately to one side of a target on a handrail so you know which way to turn.",
      "Terrain association: match the ground in front of you to the contours on the map.",
      "Dead reckoning: walk a known azimuth for a known distance."
    ]},
    {h:"Finding your position", list:[
      "Resection: shoot azimuths to two or three known landmarks, convert them to back azimuths, plot them on the map, and your position is where they cross.",
      "Intersection: from two known positions, plot azimuths to an unknown point. It is where they cross."
    ]},
    {h:"If you are lost", list:[
      "Stop, think, observe, plan. Do not keep walking.",
      "Go back to the last point you were sure of, or to a handrail you can follow.",
      "Use your safety bearing to reach a road or river that you can follow to safety.",
      "Never separate from your buddy."
    ]}
   ],
   cards:[
    ["Which way do you read a grid?","Right, then up."],
    ["How wide is a standard grid square?","1,000 meters (1 kilometer)."],
    ["What does a 6-digit grid locate?","A point to within 100 meters."],
    ["What does an 8-digit grid locate?","A point to within 10 meters."],
    ["On a 1:50,000 map, what is 1 cm on the ground?","500 meters."],
    ["On a 1:25,000 map, what is 1 cm on the ground?","250 meters."],
    ["How does a hill appear on a map?","A closed ring of contour lines."],
    ["How does a saddle appear on a map?","A low point between two higher points, like an hourglass."],
    ["How does a depression appear on a map?","A closed ring of contours with tick marks pointing inward."],
    ["What is a spur?","A short ridge sticking out from a hill, like a finger."],
    ["What is a draw?","A small valley with no flat floor."],
    ["How does a cliff appear on a map?","Contour lines touching or merged."],
    ["What do close contour lines mean?","Steep ground."],
    ["What is the contour interval?","The vertical distance between contour lines."],
    ["What is an index contour?","Every fifth line, thicker and labeled with its elevation."],
    ["What is an azimuth?","The angle measured clockwise from north, 0 to 360 degrees."],
    ["What is the azimuth of east, south, and west?","90, 180, and 270."],
    ["How do you find a back azimuth?","Add 180 if under 180, subtract 180 if over 180."],
    ["Magnetic north is right of grid north (easterly). Grid to magnetic: add or subtract?","Subtract."],
    ["Magnetic north is left of grid north (westerly). Grid to magnetic: add or subtract?","Add."],
    ["Easterly G-M angle. Magnetic to grid: add or subtract?","Add."],
    ["Westerly G-M angle. Magnetic to grid: add or subtract?","Subtract."],
    ["Westerly G-M angle. Grid to magnetic: add or subtract?","Add."],
    ["What is a pace count?","The number of double steps you take to cover 100 meters."],
    ["Does your pace count go up or down on a hill?","Up. It rises uphill, in rough ground, in the dark, and under load."],
    ["What is a handrail?","A long feature such as a road or stream that you follow."],
    ["What is a catching feature?","A feature beyond your target that tells you you went too far."],
    ["What is an attack point?","An easy feature near the target, from which you take a short, careful leg."],
    ["What is aiming off?","Aiming deliberately to one side of the target so you know which way to turn."],
    ["How do you do a resection?","Shoot azimuths to two or three known landmarks, convert to back azimuths, plot them, and find where they cross."],
    ["What do you do if you are lost?","Stop, think, observe, plan. Return to your last known point or a handrail, or use your safety bearing."],
    ["What is a safety bearing?","A compass bearing that takes you to a road, stream, or other long feature you can follow out."]
   ]},

 { id:"sg6", code:"SG.6", title:"Movement, Signals & Room Clearing", quals:"NQ.M1, NQ.M2, NQ.M3",
   blurb:"How a four-person team moves, signals, and clears a room. Muzzle discipline comes first in every drill.",
   ref:[
    {h:"Formations", cols:["Formation","When","How"], rows:[
      ["Wedge","Open ground. Good all-round view.","Leader at the point. Others on each side behind, about 10 meters apart, in a V shape."],
      ["File","Narrow paths, roads, tight ground.","One behind another, about 10 meters apart, each watching their own sector."]
    ]},
    {h:"Movement techniques", cols:["Technique","When","How"], rows:[
      ["Traveling","No threat expected.","The team moves together at normal speed in formation."],
      ["Traveling overwatch","A threat is possible.","The lead element moves ahead while the rest follow close enough to support."],
      ["Bounding overwatch","A threat is likely or present.","One element stays in a covered position and watches while the other moves forward to the next cover. Then they swap. A bound should never be longer than the overwatch element can protect."]
    ]},
    {h:"Danger area crossing", list:[
      "Halt before the area and post security in all directions.",
      "Check the far side with a small element.",
      "Cross by pairs, fast, while the others watch.",
      "Re-form on the far side, check everyone, and move on."
    ]},
    {h:"Breaking contact", list:[
      "Call 'contact' and the direction.",
      "Return fire or take cover, and keep it up while the others move.",
      "Move back by pairs. One pair watches and fires while the other bounds rearward.",
      "Go to the rally point, take a head count, and report."
    ]},
    {h:"N-9 hand signals", cols:["Signal","How"], rows:[
      ["Halt","Raise a closed fist to shoulder height."],
      ["Freeze","Closed fist raised and held still. Everyone stops moving and goes silent."],
      ["Move out","Arm extended and swept forward."],
      ["Enemy","Two fingers to your eyes, then point toward them. Show the number with your fingers."],
      ["Danger area","Flat hand, palm down, swept side to side."],
      ["Rally","Arm raised above the head and moved in a circle."],
      ["Get down","Palm pressed downward."],
      ["Come to me","Arm raised, hand beckoning toward you."],
      ["Spread out","Arms stretched out to the sides, palms down."],
      ["Close up","Hands brought together in front of you."],
      ["Listen","Cupped hand held to your ear."],
      ["I understand","Raised thumb or OK sign."],
      ["I do not understand","Open hand, palm up, shaken once."]
    ]},
    {h:"Room clearing principles", list:[
      "Muzzle discipline: never point a weapon at a teammate, and keep your finger off the trigger until you decide to shoot.",
      "Slice the pie: from outside a doorway, move in small steps to open the room a piece at a time. Look before you enter.",
      "Stack: form a line at the door. The first person enters, and the rest follow in order.",
      "Sectors: each person covers an assigned part of the room. Split to cover the corners and call out what you see.",
      "Calls: say 'moving' when you move and 'clear' when your sector is clear. Say 'threat' or 'no-shoot' for what you see.",
      "Identify before you shoot. Only shoot a threat, never a no-shoot (civilians, teammates, or unknowns).",
      "After the room is clear, hold and secure: post security, check for casualties, and report the result."
    ]}
   ],
   cards:[
    ["What is the wedge used for?","Open ground, for good all-round view."],
    ["What is the file used for?","Narrow paths, roads, and tight ground."],
    ["About how far apart are operators in a wedge or file?","About 10 meters."],
    ["When do you use traveling overwatch?","When a threat is possible."],
    ["When do you use bounding overwatch?","When a threat is likely or present."],
    ["How does bounding overwatch work?","One element watches from cover while the other moves to the next cover, then they swap."],
    ["How long should a bound be?","No longer than the overwatch element can protect."],
    ["What do you say at 'contact'?","'Contact' and the direction."],
    ["How do you break contact?","Return fire or take cover, then move back by pairs while the other pair covers, to a rally point, and take a head count."],
    ["What do you do first at a danger area?","Halt and post security in all directions."],
    ["How do you cross a danger area?","By pairs, fast, while the others cover."],
    ["What is the signal for halt?","Raised closed fist at shoulder height."],
    ["What is the signal for freeze?","Closed fist raised and held still."],
    ["What is the signal for danger area?","Flat hand, palm down, swept side to side."],
    ["What is the signal for rally?","Arm raised above the head, moved in a circle."],
    ["What is the signal for enemy?","Two fingers to your eyes, then point toward them."],
    ["What is the signal for listen?","Cupped hand to the ear."],
    ["What is 'slicing the pie'?","Moving in small steps from outside the doorway to open the room a piece at a time."],
    ["What is a stack?","A line of people at the door, ready to enter in order."],
    ["What do you call when your sector is clear?","'Clear'."],
    ["When do you shoot in a room?","Only at an identified threat, never at a no-shoot."],
    ["What do you do after clearing a room?","Hold and secure: post security, check for casualties, and report."],
    ["What is muzzle discipline?","Never point the weapon at a teammate or anything you do not mean to shoot, finger off the trigger."]
   ]},

 { id:"sg7", code:"SG.7", title:"Leadership, Orders & Reviews", quals:"NQ.L1, NQ.L2",
   blurb:"A leader gives clear orders, keeps everyone accounted for, and learns from every exercise.",
   ref:[
    {h:"Warning order", list:[
      "Situation: what is happening.",
      "Mission: what the team has to do, who, what, when, where, and why.",
      "General instructions: uniform, equipment, and rules.",
      "Timeline: when to be ready, when to move, and when the full order will come."
    ]},
    {h:"Five-paragraph order", cols:["Paragraph","Contents"], rows:[
      ["1. Situation","What is going on: the other side, the friendly forces, and the ground."],
      ["2. Mission","Who, what, when, where, and why, in one or two sentences."],
      ["3. Execution","Your intent, the plan, the task for each person or pair, and the instructions that apply to everyone."],
      ["4. Sustainment","Food, water, ammunition, medical, and transport."],
      ["5. Command and signal","Who is in charge and who takes over, where you will be, and the radio and signal plan (PACE)."]
    ]},
    {h:"Troop leading procedures", list:[
      "1. Receive the mission.",
      "2. Issue a warning order.",
      "3. Make a tentative plan.",
      "4. Start necessary movement.",
      "5. Reconnoiter.",
      "6. Complete the plan.",
      "7. Issue the order.",
      "8. Supervise."
    ]},
    {h:"After-action review", list:[
      "What was supposed to happen?",
      "What actually happened?",
      "Why was there a difference?",
      "What will we sustain, and what will we fix?",
      "Everyone speaks. Rank does not matter in the review. Focus on actions, not people."
    ]},
    {h:"Leader habits", list:[
      "Give the order once, clearly, then have each person repeat their task back (back-brief).",
      "Account for every person and every piece of equipment at every halt.",
      "Look after your people first: water, rest, injuries, and morale.",
      "Make a decision, tell the team why, and stay ready to change it."
    ]}
   ],
   cards:[
    ["What are the four parts of a warning order?","Situation, mission, general instructions, and timeline."],
    ["What are the five paragraphs of an order?","Situation, Mission, Execution, Sustainment, Command and signal."],
    ["What goes in the Mission paragraph?","Who, what, when, where, and why."],
    ["What goes in the Execution paragraph?","Your intent, the plan, the task for each person, and the instructions for everyone."],
    ["What goes in the Sustainment paragraph?","Food, water, ammunition, medical, and transport."],
    ["What goes in the Command and signal paragraph?","Who is in charge and who takes over, where you will be, and the radio and signal plan."],
    ["What are the eight troop leading steps?","Receive the mission, issue a warning order, make a tentative plan, start movement, reconnoiter, complete the plan, issue the order, supervise."],
    ["What is the first troop leading step?","Receive the mission."],
    ["What is a back-brief?","Each person repeats their task and the plan back to the leader."],
    ["What are the four after-action review questions?","What was supposed to happen, what happened, why the difference, and what to sustain and fix."],
    ["What do you account for at every halt?","Every person and every piece of equipment."],
    ["What does PACE stand for?","Primary, Alternate, Contingency, Emergency."],
    ["Who speaks in an after-action review?","Everyone. Rank does not matter and the focus is on actions, not people."],
    ["Who do leaders look after first?","Their people: water, rest, injuries, and morale."]
   ]},

 { id:"sg8", code:"SG.8", title:"Use of Force & Judgment", quals:"NQ.T1, NQ.T2",
   blurb:"Use no more force than the threat requires, and be ready to explain your decision. These are unit standards for training and are not legal advice.",
   ref:[
    {h:"Escalation ladder", cols:["Step","Meaning","Example"], rows:[
      ["Shout","Presence and clear commands.","'Stop! Hands where I can see them!'"],
      ["Show","Show that you are ready, such as raising a weapon without pointing it, or using a barrier.","Showing a weapon at low ready to a person who ignores commands."],
      ["Shove","Physical control with minimum force.","Holding, guiding, or restraining someone who resists."],
      ["Shoot","Deadly force. Only for a threat to life, and only when nothing less will stop it.","A person who is attacking with a deadly weapon and cannot be stopped another way."]
    ]},
    {h:"Principles", list:[
      "Necessity: use force only if nothing else will work.",
      "Proportionality: use no more force than the threat requires.",
      "Stop when the threat stops.",
      "Know the target and what is behind it.",
      "You explain every use of force afterward, so be able to say what you saw, what you did, and why."
    ]},
    {h:"Priorities of safety", p:"In order: hostages and victims, bystanders, the team, then the subject. Protecting the people at risk comes before protecting the team, and the team comes before the person causing the problem."},
    {h:"De-escalation", list:[
      "Stay calm and keep your voice low and steady.",
      "Give the person space, and keep an exit for them and for you.",
      "Use short, clear commands and give a choice: 'You can walk away or wait here.'",
      "Explain what will happen next, and never promise something you cannot deliver.",
      "Listen. A person who is heard is less likely to escalate."
    ]},
    {h:"Decision cycle (OODA)", p:"Observe what is happening, Orient by making sense of it, Decide what to do, Act, and then observe again. A fast, clear loop beats a perfect plan that comes too late."},
    {h:"Tabletop plan template", list:[
      "Situation and objective.",
      "Priorities of safety.",
      "Resources: people, gear, and information.",
      "Options: at least three, with the good and bad of each.",
      "Decision and why.",
      "Abort criteria: the signs that mean stop and withdraw.",
      "Communication and PACE plan."
    ]},
    {h:"Force report", p:"Write what the threat was, what warnings you gave, what force you used, why, who saw it, and any injuries. Write it as soon as you can after the event."}
   ],
   cards:[
    ["What are the four steps of the escalation ladder?","Shout, show, shove, shoot."],
    ["When is deadly force justified?","Only for a threat to life, when nothing less will stop it."],
    ["What does necessity mean?","Use force only if nothing else will work."],
    ["What does proportionality mean?","Use no more force than the threat requires."],
    ["When do you stop using force?","When the threat stops."],
    ["What are the priorities of safety, in order?","Hostages and victims, bystanders, the team, then the subject."],
    ["Name 3 de-escalation methods.","Stay calm, give space, use short clear commands with a choice, explain next steps, and listen."],
    ["What does OODA stand for?","Observe, Orient, Decide, Act."],
    ["What goes in an abort criterion?","The signs that mean stop and withdraw."],
    ["How many options do you give in a tabletop plan?","At least three, with the good and bad of each."],
    ["What must a force report include?","The threat, your warnings, the force used, why, witnesses, and injuries."],
    ["Why know what is behind your target?","Because a missed shot can hit someone else."],
    ["Why does listening help de-escalate?","A person who feels heard is less likely to escalate."]
   ]},

 { id:"sg9", code:"SG.9", title:"Weapons Safety & Marksmanship", quals:"NQ.S1 to NQ.S4, NQ.S.A",
   blurb:"Safe habits first, then accuracy, then speed. The four safety rules apply to every weapon at every moment.",
   ref:[
    {h:"The four safety rules", list:[
      "Treat every weapon as if it is loaded.",
      "Never point a weapon at anything you are not willing to destroy.",
      "Keep your finger off the trigger until your sights are on the target and you have decided to shoot.",
      "Be sure of your target and what is beyond it."
    ]},
    {h:"Range commands", cols:["Command","Meaning"], rows:[
      ["Load","Put a magazine in and chamber a round, pointed downrange."],
      ["Ready","Weapon at the ready, pointed downrange, finger off trigger."],
      ["Fire","Begin firing on the command or signal."],
      ["Cease fire","Stop shooting immediately, finger off trigger, weapon pointed downrange. Anyone can call it."],
      ["Clear, unload, show clear","Remove the magazine, lock the action open, and show the empty chamber to the safety officer."]
    ]},
    {h:"Fundamentals", list:[
      "Stance: balanced, leaning slightly toward the target.",
      "Grip: firm and consistent, with the support hand pulling the weapon into your shoulder or the pistol into your hand.",
      "Sight alignment: the front sight centered in the rear sight, level with the top.",
      "Sight picture: the aligned sights on the target. Focus on the front sight.",
      "Breathing: pause at the natural point between breaths.",
      "Trigger: press smoothly straight back without moving the sights.",
      "Follow-through: stay on the sights after the shot and let the weapon settle."
    ]},
    {h:"Malfunctions", list:[
      "If the weapon does not fire, tap the magazine, rack the action, and assess.",
      "If it still does not fire, take cover, lock the action open, and clear it.",
      "Never look into the weapon with your finger on the trigger."
    ]},
    {h:"Cover, low light, and no-shoots", list:[
      "From behind cover, expose as little of yourself as you can and shoot from the edge, not over the top.",
      "In low light, use the light to identify the target, and never shoot at something you have not positively identified. Use the light in short bursts, and move after you light, because the light shows where you are.",
      "Always identify the target before you shoot. A no-shoot target gets no shots.",
      "At a doorway, shoot from outside the frame as you open each part of the room."
    ]}
   ],
   cards:[
    ["What is safety rule 1?","Treat every weapon as if it is loaded."],
    ["What is safety rule 2?","Never point a weapon at anything you are not willing to destroy."],
    ["What is safety rule 3?","Keep your finger off the trigger until your sights are on the target and you have decided to shoot."],
    ["What is safety rule 4?","Be sure of your target and what is beyond it."],
    ["Who can call 'cease fire'?","Anyone."],
    ["What does 'cease fire' mean?","Stop shooting immediately, finger off trigger, weapon pointed downrange."],
    ["What does 'clear, unload, show clear' mean?","Remove the magazine, lock the action open, and show the empty chamber."],
    ["What do you focus on for sight picture?","The front sight."],
    ["How should you press the trigger?","Smoothly straight back without moving the sights."],
    ["What is follow-through?","Staying on the sights after the shot and letting the weapon settle."],
    ["What do you do if a weapon does not fire?","Tap the magazine, rack the action, and assess."],
    ["What do you do if the stoppage continues?","Take cover, lock the action open, and clear it."],
    ["Where do you shoot from behind cover?","From the edge, not over the top."],
    ["What must you do before you shoot in low light?","Use the light to positively identify the target."],
    ["How do you use a weapon light?","In short bursts, and move after you light, because it shows where you are."],
    ["What do you do about a no-shoot target?","Fire no shots at it."]
   ]},

 { id:"sg10", code:"SG.10", title:"Physical Standards & Training", quals:"NQ.P1, NQ.P2",
   blurb:"The pass marks, and how to build up to them safely. Get medical clearance before you train for or attempt any of these.",
   ref:[
    {h:"Training rules", list:[
      "Add no more than about 10 percent to your weekly distance or load.",
      "Rest at least one day a week, and sleep.",
      "Look after your feet: dry socks, boots that fit, and treat hot spots right away.",
      "Drink water before, during, and after, and learn the signs of heat illness: headache, dizziness, nausea, cramps, fainting, confusion, or very hot skin. Confusion or collapse is an emergency. Stop, cool the person right away (cold water, shade, wet cloths), and call for medical help.",
      "Never ruck or swim alone.",
      "Pain that sharpens or that is in a joint is a reason to stop, not to push through."
    ]},
    {h:"Building the skills", cols:["Event","How to build it"], rows:[
      ["Pull-ups","Do 3 days a week. If you cannot do one, use slow negatives (jump up and lower for 5 seconds) and band-assisted sets. Then do several sets at about half your max. Keep reps strict."],
      ["Push-ups","Do several sets a day at about half your max on 3 or more days a week. Add reps slowly. Keep the body straight."],
      ["300-meter sprint","Run 6 to 8 hard efforts of 100 meters with a walk back, once a week. Work toward 200 and 300 meter efforts."],
      ["1.5-mile and 5-mile runs","Do 3 runs a week: one easy, one intervals (such as 6 by 400 meters), and one long and steady. Race pace for the final weeks."],
      ["Rucking","Start with 15 to 25 pounds over 2 to 3 miles. Add distance first, then weight. Work up to 4 miles with 35 pounds, then 8 and 12 miles with 45 pounds, one long ruck every one to two weeks."],
      ["Swimming","Swim 2 or 3 times a week. Learn freestyle breathing first, then add distance, then swim in uniform with a lifeguard."]
    ]}
   ],
   cards:[
    ["How much should you add to your weekly load?","No more than about 10 percent."],
    ["What are the signs of heat illness?","Headache, dizziness, nausea, cramps, fainting, confusion, or very hot skin."],
    ["What do you do if someone is confused or collapses in the heat?","Stop, cool them right away, and call for medical help."],
    ["How do you train for pull-ups if you cannot do one?","Slow negatives and band-assisted sets."],
    ["What do you add first in rucking, distance or weight?","Distance."],
    ["Should you ever ruck or swim alone?","No."]
   ]}
];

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
    <a class="tile cut wide" href="#/study"><span class="idx">SG</span><b>Study Guide</b><span class="go"><span>REFERENCE // FLASHCARDS // QUIZ</span><span>&#9654;</span></span></a>
  </div>
  <p class="xlink">Looking for the contingency organization? See <a href="rhodes-island.html#/rhodes-island">Rhodes Island</a>.</p></div>`;
}

function qualification(){
  return `
  ${crumbs([["Home","#/home"],["Qualification"]])}
  <p class="eyebrow">// Standards</p>
  <h1>Qualification <span class="tag">NQ</span></h1>${rule}
  <p>Task Force November-9 operates at standards which have been set by various special operations forces and law enforcement agencies from around the world. The standards in this section are drawn from published FBI, FBI Hostage Rescue Team, SWAT, and Army Special Forces selection and training material, and the numbers are set by N-9. As such, these qualifications will serve as a minimum performance level which must be met by anyone on the team. In order to be accepted into November-9 you must win a unanimous vote from all active members of the team. If the vote succeeds, you must perform all of the below listed required qualifications. Once these standards are met, you will be accepted, and given a place on the team roster.</p>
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
  if (d.l) return `<div class="dist"><span class="num${d.l.length > 3 ? " sm" : ""}">${esc(d.l)}</span>${d.u ? `<span class="u">${esc(d.u)}</span>` : ""}</div>`;
  if (sec.letter) return `<div class="dist"><span class="num${sec.letter.length > 2 ? " sm" : ""}">${esc(sec.letter)}</span></div>`;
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
      const id = did(k, si, di), done = prog[id] ? " done" : "", pb = d.b || parBadge(d.t);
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
  ri: { title:"The Cassandra Initiative", sub:"Rhodes Island // CABAL Tactical International", mark:'<img src="img/rook.png" alt="">', est:"Established in 2020" },
  cef: { title:"CEF Raiders", sub:"Contingency Expeditionary Force // Rhodes Island", mark:'<img src="img/cef.png" alt="">', est:"Contingency Expeditionary Force" }
};
function setSite(k){
  const x = SITES[k];
  document.getElementById("ttl-b").textContent = x.title;
  document.getElementById("ttl-s").textContent = x.sub;
  const mk = document.getElementById("mark"); mk.innerHTML = x.mark; mk.style.display = x.mark ? "" : "none";
  document.title = k === "ri" ? "Rhodes Island" : k === "cef" ? "CEF Raiders" : "November-9 Handbook";
  document.body.classList.toggle("ri", k === "ri");
  document.body.classList.toggle("cef", k === "cef");
  document.getElementById("sitefoot").textContent = x.est;
  const tc = document.querySelector('meta[name="theme-color"]'); if (tc) tc.content = k === "ri" ? "#3a96ff" : k === "cef" ? "#7d7a52" : "#100f0d";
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
    <a class="tile cut" href="#/rhodes-island/roadmap"><span class="idx">03</span><b>Restart Roadmap</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/rhodes-island/library"><span class="idx">04</span><b>Field Library</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/rhodes-island/resources"><span class="idx">05</span><b>Resource Library</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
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
      <p>The CEF has a portal of its own, covering its mission, organization, selection, and training.</p>
      <a class="btn cut" href="cef.html#/cef">Open CEF Raiders portal &#9654;</a>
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
  <p>If you specialize in the medical, scientific, or technological fields we recommend that you bring equipment pertaining to your professions that allow you to utilize your skills in the field.</p>
  <p>For what to learn, train, and bring for your field, see the <a class="linkcode" href="#/rhodes-island/library">Field Library</a> and the <a class="linkcode" href="#/rhodes-island/roadmap">Restart Roadmap</a>.</p>`;
}


function rhodesNav(){ return ""; }
function rhodesLibrary(){
  const list = RFIELDS.map(f => `<a class="pipe cut" href="#/rhodes-island/field/${f.id}"><span class="code cut">${f.code}</span><span class="ptitle">${esc(f.title)}</span><span class="pwhen">${esc(f.quals)}</span></a>`).join("");
  return `${crumbs([["Rhodes Island","#/rhodes-island"],["Field Library"]])}
  <p class="eyebrow">// Instruction for first wave agents</p>
  <h1>Field Library</h1>${rule}
  <p>One page for each field that keeps modern life running. Every page gives the mission, what to do in what order, the core knowledge, what to train and bring now, and where to find the best free references. Each also has flashcards and a quiz.</p>
  <p class="callout cut">Start with <a class="linkcode" href="#/rhodes-island/roadmap">the Restart Roadmap</a>, then read the field you were chosen for, and then the fields that depend on yours. Build your own offline copy of the <a class="linkcode" href="#/rhodes-island/resources">Resource Library</a>.</p>
  <div class="pipes">${list}</div>`;
}
function fieldPage(id){
  const d = RFDECKS.find(x => x.id === id);
  if (!d) return rhodesLibrary();
  return `${crumbs([["Rhodes Island","#/rhodes-island"],["Field Library","#/rhodes-island/library"],[d.code]])}
  <p class="eyebrow">// ${esc(d.quals)}</p>
  <h1>${esc(d.title)} <span class="tag">${d.code}</span></h1>${rule}
  <p>${lk(d.blurb)}</p>
  <div class="segs" role="tablist"><button data-m="ref" class="on">Reference</button><button data-m="cards">Flashcards</button><button data-m="quiz">Quiz</button></div>
  <div id="sbody"></div>`;
}
function rhodesRoadmap(){
  const phases = [
    ["Phase 0","Days 0 to 14","Safety first. Account for people. Water, shelter, first aid, and a radio link. Count everything you have."],
    ["Phase 1","Weeks 2 to 12","Safe water and latrines. Clinic. First gardens and food rationing. Power for the critical loads. Written records."],
    ["Phase 2","Months 3 to 12","First harvest and preserved food. A workshop and a repair stock. A school. Radio network. A seed bank."],
    ["Phase 3","Years 1 to 3","Make consumables: soap, lime, charcoal, brick, leather. Reliable local power. Better tools and machines. Trade with neighbors."],
    ["Phase 4","Years 3 to 10","Glass, paper, metals, and machine tools. Medicine and lab work. Electronics repair. Teaching the next generation."]
  ].map(r => `<li class="lesson cut"><b>${esc(r[0])} <span class="pwhen">${esc(r[1])}</span></b>${esc(r[2])}</li>`).join("");
  return `${crumbs([["Rhodes Island","#/rhodes-island"],["Restart Roadmap"]])}
  <p class="eyebrow">// Plan</p>
  <h1>Restart Roadmap</h1>${rule}
  <p>RHODES ISLAND exists so that a collapse does not erase modern life. The goal is not only to survive but to keep medicine, technology, production, and infrastructure alive and growing. This page gives the order of work and the rules that guide it.</p>
  <div class="sub">Rules of the roadmap</div>
  <ul class="sq">
    <li><b>Safety and law first.</b> RHODES ISLAND is a backup plan. It works lawfully, with civil authority where it exists, and it is only activated when absolutely needed.</li>
    <li><b>Salvage, then repair, then make.</b> Using what already exists is far easier than making from scratch. Make new things when salvage runs out.</li>
    <li><b>Rule of threes (rough guide).</b> About 3 minutes without air, 3 hours in harsh weather without shelter, 3 days without water, 3 weeks without food. Work in that order.</li>
    <li><b>Water and waste before medicine.</b> Clean water and sanitation prevent more deaths than any treatment.</li>
    <li><b>Knowledge is the most valuable stock.</b> Knowledge is spread across many people. Find them, write it down, and pair every expert with an apprentice.</li>
    <li><b>Write everything down.</b> Records of people, supplies, decisions, and results.</li>
    <li><b>Build redundancy.</b> Two sources of water, two ways to communicate, three copies of the library.</li>
  </ul>
  <div class="sub">The five phases</div>
  <ul class="lessons">${phases}</ul>
  <div class="sub">Which fields lead each phase</div>
  <div class="tblw"><table class="tbl"><thead><tr><th>Phase</th><th>Lead fields</th></tr></thead><tbody>
    <tr><td>0</td><td>${lk("RF.1 medicine, RF.2 water, RF.4 shelter, RF.7 communications, RF.11 leadership")}</td></tr>
    <tr><td>1</td><td>${lk("RF.2 water and sanitation, RF.1 clinic, RF.3 food, RF.6 power, RF.11 records")}</td></tr>
    <tr><td>2</td><td>${lk("RF.3 harvest and storage, RF.5 workshop, RF.9 school, RF.7 radio network")}</td></tr>
    <tr><td>3</td><td>${lk("RF.8 materials, RF.6 power, RF.5 machines, RF.4 building, RF.11 trade")}</td></tr>
    <tr><td>4</td><td>${lk("RF.8 materials, RF.5 machine tools, RF.1 medicine production, RF.7 electronics, RF.9 education, RF.10 culture")}</td></tr>
  </tbody></table></div>
  <div class="sub">What the first wave is for</div>
  <p>The first wave does not rebuild everything. It keeps the most important skills and records alive through the hardest years and trains the people who will carry them forward. Read your field page, train for it now, and keep your kit ready.</p>
  <div class="btnrow" style="margin-top:22px"><a class="btn cut" href="#/rhodes-island/library">Open the Field Library &#9654;</a><a class="btn cut" href="#/rhodes-island/resources">Open the Resource Library &#9654;</a></div>`;
}
const RES = [
 ["Build your own offline library",[
  ["Kiwix","A free offline reader. It opens compressed content files (ZIM files) with no internet. Wikipedia, Project Gutenberg, medical collections, and more are available. Wikipedia comes in a full version, a no-pictures version, and a mini version that keeps only article introductions and is about 95 percent smaller.","https://library.kiwix.org"],
  ["Kiwix Hotspot","Serves the whole library over a local Wi-Fi network from a small computer, so phones can read it with no internet.","https://www.kiwix.org"],
  ["Project Gutenberg","Free public-domain books, including old technical and military manuals. Downloadable for offline use.","https://www.gutenberg.org"],
  ["Internet Archive","Scans of books and manuals you can download as PDF, such as public training manuals.","https://archive.org"],
  ["Long Now Manual for Civilization","A list of about 3,500 books chosen to sustain or rebuild civilization. Use it to pick your own printed shelf.","https://longnow.org/ideas/how-can-we-create-a-manual-for-civilization/"]
 ]],
 ["Medicine and public health",[
  ["Hesperian Health Guides","Where There Is No Doctor, Where There Is No Dentist, A Book for Midwives, and more. HealthWiki gives free digital access to many titles.","https://hesperian.org"],
  ["WHO Model List of Essential Medicines","The core medicines a basic health system needs (over 520 in the 2025 edition).","https://www.who.int/groups/expert-committee-on-selection-and-use-of-essential-medicines/essential-medicines-lists"]
 ]],
 ["Water, sanitation, and shelter",[
  ["The Sphere Handbook","The humanitarian minimum standards for water, sanitation, food, shelter, and health.","https://www.spherestandards.org/handbook"],
  ["WEDC guides","Illustrated guides on water, sanitation, and hygiene, free to download.","https://lboro.ac.uk/research/wedc/resources/pubs/guides"],
  ["Practical Action technical briefs","Short, practical briefs on energy, water, farming, construction, and small-scale manufacturing.","https://infohub.practicalaction.org"]
 ]],
 ["Food and farming",[
  ["Seed Savers Exchange","How to save seed, and a large collection of heirloom and open-pollinated varieties.","https://www.seedsavers.org/how-to-save-seeds"]
 ]],
 ["Building, making, and machines",[
  ["Open Source Ecology","The Global Village Construction Set: open designs for 50 machines. Not all are finished, so test before you rely on them.","https://wiki.opensourceecology.org"],
  ["Public training manuals","Old US Army technical manuals, such as Fundamentals of Machine Tools (TC 9-524), can be found on the Internet Archive and Project Gutenberg.","https://archive.org"]
 ]],
 ["Overview, civil defense, and communications",[
  ["The Knowledge, by Lewis Dartnell","A book about how to rebuild key technologies after a disaster, using salvaged materials where possible.","https://penguinrandomhouse.com/books/312366/the-knowledge-by-lewis-dartnell"],
  ["Nuclear War Survival Skills (ORNL-5037)","A civil defense manual by Cresson Kearny, first published by Oak Ridge National Laboratory in 1979, with shelter and survival instructions. Later editions add copyrighted changes.","https://www.osti.gov/biblio/814213"],
  ["ARRL new ham resources","How to get an amateur radio license, a class near you, and the Technician question pool.","https://www.arrl.org/new-ham-resources"]
 ]]
];
function rhodesResources(){
  const groups = RES.map(g => `<div class="sub">${esc(g[0])}</div>${g[1].map(r => `<article class="unit cut" style="grid-template-columns:1fr"><div><h3>${esc(r[0])}</h3><p>${esc(r[1])}</p><a class="btn cut" href="${esc(r[2])}" target="_blank" rel="noopener">Open &#9654;</a></div></article>`).join("")}`).join("");
  return `${crumbs([["Rhodes Island","#/rhodes-island"],["Resource Library"]])}
  <p class="eyebrow">// Where to find it</p>
  <h1>Resource Library</h1>${rule}
  <p>Free, well-known references for every field. These links need the internet, so the most important step is to <b>download them now and keep copies offline</b>.</p>
  <div class="sub">Build your personal offline vault</div>
  <ul class="sq">
    <li><b>Pick your storage.</b> A phone, a laptop, and an external drive or two. Wikipedia with pictures needs a large amount of space, so start with the mini or no-pictures versions if space is short.</li>
    <li><b>Download.</b> Install Kiwix, then download the collections you need. Save the PDF manuals for your field.</li>
    <li><b>Test it with the internet off.</b> Open every file in airplane mode.</li>
    <li><b>Keep three copies in different places.</b> Power drives on from time to time, because storage can fail.</li>
    <li><b>Print the vital pages.</b> Paper needs no power. Print the first aid, water treatment, and your field's key pages.</li>
    <li><b>Share with your group.</b> Copy the library to a drive for each person you trust.</li>
  </ul>
  ${groups}
  <p class="callout cut">Links go to outside websites and may change. Check any medical, electrical, or chemical instruction against a current official source and a trained person before you rely on it.</p>`;
}

// ---- Field Guide ----
// turn "NQ.S1" / "NQ.F3" in text into links to that qualification section
const QKEY = {S:"shooting", F:"firstaid", P:"physical", N:"nav", M:"movement", R:"radio", L:"leadership", T:"judgment"};
const SITEKEY = () => { const r = window.DEFAULT_ROUTE || ""; return r.indexOf("rhodes") > -1 ? "ri" : r.indexOf("#/cef") > -1 ? "cef" : "n9"; };
const ON_RI = () => SITEKEY() === "ri";
const lk = t => esc(t).replace(/NQ\.(S\.A|[SFPNMRLT]\d)|SG\.(\d+|Q)\b|RF\.(\d+)\b|CF\.(\d+)\b/g, (m, c, n, r, f) => {
  const k = SITEKEY();
  if (f) return k === "cef" ? `<a class="linkcode" href="#/cef/study/cf${f}">${m}</a>` : m;
  if (r) return k === "ri" ? `<a class="linkcode" href="#/rhodes-island/field/rf${r}">${m}</a>` : k === "cef" ? `<a class="linkcode" href="rhodes-island.html#/rhodes-island/field/rf${r}">${m}</a>` : m;
  const pre = k === "cef" ? "index.html" : "";
  if (k === "ri") return m;
  return c ? `<a class="linkcode" href="${pre}#/qualification/${QKEY[c[0]]}@NQ.${c}">NQ.${c}</a>`
    : `<a class="linkcode" href="${pre}#/study/${n === "Q" ? "sgq" : "sg" + n}">SG.${n}</a>`;
});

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
  <p class="callout cut"><b>Study materials:</b> every lesson links to a study deck with reference sheets, flashcards, and a quiz. <a class="linkcode" href="#/study">Open the Study Guide</a>.</p>
  <div class="sub">Pipeline at a glance</div>
  <div class="pipes">${glance}</div>
  <div class="sub">Phases</div>
  <div class="fgbar"><button class="linkbtn" id="fg-expand">Expand all</button><button class="linkbtn" id="fg-collapse">Collapse all</button></div>
  ${phases}
  <div class="sub">Conditioning plan (NQ.P)</div>
  <ul class="sq">${g.fitness.map(f => `<li><b>${esc(f[0])}.</b> ${lk(f[1])}</li>`).join("")}</ul>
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

// ---- Study Guide ----
const SKEY = "n9-study-v1";
let sprog = {}; try { sprog = JSON.parse(localStorage.getItem(SKEY) || "{}"); } catch(e){}
const saveS = () => { try { localStorage.setItem(SKEY, JSON.stringify(sprog)); } catch(e){} };
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
/* ============ EXTRA CARDS, NEW DECKS, GENERATORS ============ */
const EXTRA = {
 sg1:[
  ["Which line holds the grid of the pickup site?","Line 1."],
  ["Which line gives your frequency and call sign?","Line 2."],
  ["Which line says how urgent the evacuation is?","Line 3."],
  ["Which line says whether a hoist or ventilator is needed?","Line 4."],
  ["Which line says how many patients cannot walk?","Line 5."],
  ["Which line tells the crew whether the area is safe?","Line 6."],
  ["Which line tells the vehicle how to find you?","Line 7."],
  ["Which line says if a patient is a civilian or military?","Line 8."],
  ["Why might line 1 not be where the injury happened?","The vehicle may need a safer or clearer place to land or stop."],
  ["Precedence A and B share which time limit?","2 hours."],
  ["One casualty cannot walk and needs evacuation as soon as possible. Say lines 3 and 5.","Line 3: one Alpha. Line 5: one Lima."]
 ],
 sg2:[
  ["What does 'Radio check' ask for?","A report of how well your signal is being received."],
  ["What does 'I say again' mean?","I am repeating my message, for clarity or because you asked."],
  ["What does 'Radio silence' mean?","Do not transmit unless there is an emergency or you are ordered to."],
  ["What does 'Mayday' mean?","A distress call: someone is in grave danger and needs help right away."],
  ["What should you do if you hear no reply?","Check your radio, try again, and move to the next PACE step if it still fails."],
  ["Which word is used for the letter A?","Alfa. 'Alpha' is also widely used and understood."],
  ["Why avoid names on the radio?","Anyone with a radio may be listening, so names can give away who and where you are."],
  ["Why wait a second after pressing the button before speaking?","So the first word is not cut off."],
  ["Which words end a message: 'over' or 'out'? When?","Over when you expect a reply. Out when you do not."],
  ["Why say 'break' between lines of a report?","It lets the receiver write down each line and shows where one ends."]
 ],
 sg3:[
  ["What does the I in MIST stand for?","Injuries found or suspected."],
  ["What does the S in MIST stand for?","Signs and symptoms, such as breathing, pulse, and level of consciousness."],
  ["Why send 'contact' before the full SALUTE report?","It warns everyone at once. The details follow when you can send them."],
  ["What is a SITREP for?","To tell command what is happening now and what you need."],
  ["What does 'splash' mean in a call for fire?","Rounds will land in about 5 seconds."],
  ["What does 'shot' mean in a call for fire?","The round or rounds have been fired."],
  ["What does 'repeat' mean in fire support?","Fire the same mission again."],
  ["Which MIST item tells the medic what to look for?","Mechanism of injury."],
  ["Who reads back a call for fire?","The fire direction center. The observer corrects any error."]
 ],
 sg4:[
  ["What is the first thing to check before you go to a casualty?","That the area is safe for you."],
  ["What does the E in MARCHE stand for?","Everything else: other injuries, splints, pain, and keeping the casualty warm."],
  ["Where do you put a tourniquet if you cannot find the wound or are under fire?","High and tight over the clothing, then move to cover."],
  ["Why tighten a tourniquet until the bleeding stops?","A loose tourniquet can make bleeding worse."],
  ["How do you apply direct pressure?","Press firmly on the wound with a clean dressing and do not lift it to look."],
  ["Do you remove an object stuck in a wound?","No. Pad around it and leave it in place."],
  ["Do you give food or drink to a casualty who is not fully alert?","No."],
  ["What do you do for a suspected neck or spine injury?","Keep the head and neck still and do not move the casualty unless they are in danger."],
  ["What if a chest seal and the breathing gets worse?","Lift or remove the seal so air can escape, reassess, and get a trained medic."],
  ["Which care level is covered by a Stop the Bleed or Red Cross course?","Hands-on training, which this deck does not replace."]
 ],
 sg5:[
  ["What is an easting?","The number on a vertical grid line. It is read first, left to right."],
  ["What is a northing?","The number on a horizontal grid line. It is read second, bottom to top."],
  ["Which is more precise, a 6-digit or an 8-digit grid?","The 8-digit grid, to within 10 meters."],
  ["What is a ridge?","A line of high ground with lower ground on both sides."],
  ["What is a valley?","Low ground between higher ground. Its contours form a V or U pointing uphill."],
  ["What color shows water on a standard topographic map?","Blue."],
  ["What color are contour lines on a standard topographic map?","Brown."],
  ["What color shows vegetation on a standard topographic map?","Green."],
  ["What are the three norths?","True north, magnetic north, and grid north."],
  ["What is the G-M angle?","The angle between grid north and magnetic north."],
  ["Where do you find the declination diagram?","In the margin of the map."],
  ["Why keep a compass away from metal and electronics?","They pull the needle off and give a wrong reading."]
 ],
 sg6:[
  ["What is the fatal funnel?","The doorway, where you are most exposed, so you cross it quickly."],
  ["What is a rally point?","A place chosen ahead of time where the team regroups if it is separated."],
  ["What does a head count confirm?","That everyone is accounted for."],
  ["Why keep about 10 meters between operators in the open?","So one threat cannot hit the whole team at once."],
  ["What is the difference between cover and concealment?","Cover stops rounds. Concealment only hides you."],
  ["What do you check when you get to the next cover?","Your sector, your teammates, and your ammunition."]
 ],
 sg7:[
  ["Why issue a warning order early?","So the team can prepare while you finish planning."],
  ["What is intent?","What the mission must achieve, so people can adapt if the plan fails."],
  ["Who is in command if the leader is hit?","The next person in the chain of command named in the order."],
  ["In an after-action review, what does 'sustain' mean?","Keep doing what worked."],
  ["In an after-action review, what does 'fix' or 'improve' mean?","Change what did not work and say how."],
  ["Why do a back-brief?","It shows the leader that everyone understood the plan."]
 ],
 sg8:[
  ["What does 'imminent' mean?","About to happen right now."],
  ["Is a threat to property enough for deadly force?","No. Deadly force is for a threat to life."],
  ["What do you do right after force is used?","Stop, give first aid, call for help, secure the scene, and report."],
  ["Why give a warning before force when you can?","It gives the person a chance to comply."],
  ["How is a use of force judged?","By what a reasonable person would do with what you knew at that moment."],
  ["What do you do if the situation changes after you decide?","Reassess and change the plan, including stopping."]
 ],
 sg9:[
  ["What is the first thing you do when handed a weapon?","Check that it is clear."],
  ["Where do you point the muzzle during a stoppage?","Downrange, with your finger off the trigger."],
  ["What are the six marksmanship fundamentals?","Stance, grip, sight alignment, sight picture, breathing, and trigger press."],
  ["Why wear eye and ear protection?","Rounds, debris, and noise can permanently injure eyes and hearing."],
  ["What is the low ready position?","Muzzle angled down and away from teammates, finger off the trigger, ready to raise."],
  ["How do you treat a weapon on a cold range?","Cleared, and no one fires or loads without a command."]
 ],
 sg10:[
  ["What do you need before runs, rucks, and swims?","Medical clearance."],
  ["Why swim only with a lifeguard present?","Swimming is the event most likely to go wrong without anyone noticing."],
  ["How should you load a ruck?","Heavy items high and close to your back."],
  ["What is a strict pull-up?","Start from a dead hang, chin over the bar, no kipping or swinging."],
  ["What do you do about a hot spot on your foot?","Stop and cover it before it becomes a blister."],
  ["How much rest between events does the FBI physical fitness test allow?","Up to 5 minutes."]
 ]
};

const NEWDECKS = [
 { id:"sg11", code:"SG.11", title:"Glossary & Acronyms", quals:"All qualifications",
   blurb:"The short words and abbreviations used across every deck. If you meet a term you do not know, look it up here.",
   ref:[{h:"Terms", cols:["Term","Meaning"], rows:[
     ["AAR","After-action review: a team talk about what happened and why, so the team improves."],
     ["AO","Area of operations: the ground a unit is responsible for."],
     ["CASEVAC","Casualty evacuation in any available vehicle."],
     ["EPW","Enemy prisoner of war."],
     ["FDC","Fire direction center: gets the call for fire and sends orders to the guns."],
     ["G-M angle","The angle between grid north and magnetic north."],
     ["HRT","FBI Hostage Rescue Team."],
     ["LZ","Landing zone: a place for helicopters to land."],
     ["MARCHE","Massive hemorrhage, Airway, Respiration, Circulation, Head/Hypothermia, Everything else."],
     ["MEDEVAC","Evacuation in a dedicated medical vehicle with medical staff."],
     ["MIST","Mechanism, Injuries, Signs and symptoms, Treatment."],
     ["NTOA","National Tactical Officers Association: a training body for police tactical teams."],
     ["OODA","Observe, Orient, Decide, Act."],
     ["OP","Observation post: a place to watch an area."],
     ["OPORD","Operation order: the five-paragraph order."],
     ["OPSEC","Operations security: protecting information that could help an enemy."],
     ["PACE","Primary, Alternate, Contingency, Emergency: a communication plan."],
     ["PZ","Pickup zone: where people or casualties are picked up."],
     ["ROE","Rules of engagement: limits on when and how force may be used."],
     ["RP","Rally point: a place chosen ahead of time to regroup."],
     ["SALUTE","Size, Activity, Location, Unit, Time, Equipment."],
     ["SITREP","Situation report."],
     ["SOP","Standard operating procedure: the usual way a task is done."],
     ["SWAT","Special Weapons and Tactics."],
     ["TCCC","Tactical Combat Casualty Care: the standard for care in combat."],
     ["TOT","Time on target: guns fire so all rounds land at the same moment."],
     ["WARNO","Warning order: an early notice of a mission."]
   ]}],
   cards:[]
 },
 { id:"sg12", code:"SG.12", title:"Posts, Perimeters & Checkpoints", quals:"NQ.M1, NQ.M3, NQ.T1, NQ.L2",
   blurb:"How a small team watches a place and controls who comes near it. These are defensive basics. Every one of them uses the force rules in SG.8.",
   ref:[
    {h:"Posts and sentries", list:[
      "A post watches one sector. Every person on a post knows their sector, their orders, and who to call.",
      "Hand over a post with a brief: what you saw, what changed, the orders, and the radio check.",
      "Report what you see with SALUTE (SG.3) and write each report and its time in a log.",
      "Stay awake and alert. Rotate often. Tired sentries miss things."
    ]},
    {h:"Perimeter", list:[
      "Spread positions so each covers a sector and the sectors overlap, with no gaps.",
      "Choose cover that stops rounds, not just concealment that hides you.",
      "Keep light, noise, and movement low after dark.",
      "Stand-to: the whole team is ready at first and last light, when attacks are most likely.",
      "Keep a rest plan so part of the team is always awake."
    ]},
    {h:"Challenge and password", p:"A challenge and password is a spoken pair that proves a person belongs. One side asks, and the other must give the agreed answer. Change it often, and never say it on an open radio."},
    {h:"Checkpoints (safe lane rules)", list:[
      "Use signs, lights, and barriers so drivers see the checkpoint early and slow down.",
      "Keep the searchers and the cover team separate. One person talks to the driver and the rest cover.",
      "Nobody stands in the path of a moving vehicle.",
      "Use the force ladder from SG.8: shout, show, shove, shoot. Shoot only for a threat to life.",
      "Have a plan to stop the checkpoint, call for help, and withdraw."
    ]}
   ],
   cards:[
    ["What does a post watch?","One sector."],
    ["What goes in a post handover brief?","What you saw, what changed, the orders, and the radio check."],
    ["How do you report what you see at a post?","With a SALUTE report, and log it with the time."],
    ["What is stand-to?","The whole team is ready at first and last light."],
    ["Why do sectors overlap in a perimeter?","So there are no gaps between positions."],
    ["What is the difference between cover and concealment?","Cover stops rounds. Concealment only hides you."],
    ["What is a challenge and password?","A spoken pair: one side asks, and the other gives the agreed answer."],
    ["Should you say the password on an open radio?","No."],
    ["Why have a rest plan?","So part of the team is always awake and alert."],
    ["Why use signs and lights at a checkpoint?","So drivers see it early and slow down."],
    ["Why separate searchers from the cover team at a checkpoint?","So someone is always watching while others search."],
    ["Where must nobody stand at a checkpoint?","In the path of a moving vehicle."],
    ["When may a checkpoint team use deadly force?","Only for a threat to life, when nothing less will work."],
    ["What do you need to have ready at a checkpoint?","A plan to stop it, call for help, and withdraw."]
   ]
 }
];
NEWDECKS[0].cards = NEWDECKS[0].ref[0].rows.map(r => [`What does ${r[0]} mean?`, r[1]]);

/* ---- random question generators: each returns {q, a, w:[wrong answers]} ---- */
const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const uniq = (a, right, n) => shuffle([...new Set(a.filter(x => x !== right))]).slice(0, n);
const NUMW = ["zero","one","two","three","four","five","six","seven","eight","niner"];
const sayDigits = s => s.split("").map(c => c === "." ? "point" : NUMW[+c]).join(" ");
const digitStr = (n, minNine) => { let s = ""; for (let i = 0; i < n; i++) s += rnd(0, 9); if (minNine && !s.includes("9")) { const p = rnd(0, n - 1); s = s.slice(0, p) + "9" + s.slice(p + 1); } return s; };
const wrongDigits = (s, sep) => { const out = new Set(); let t = 0; while (out.size < 3 && t++ < 40) { const arr = s.split(""); const p = rnd(0, arr.length - 1); if (arr[p] === ".") continue; let c; do { c = String(rnd(0, 9)); } while (c === arr[p]); arr[p] = c; out.add(sayDigits(arr.join(""))); } return [...out]; };
const PHON = ["Alfa","Bravo","Charlie","Delta","Echo","Foxtrot","Golf","Hotel","India","Juliett","Kilo","Lima","Mike","November","Oscar","Papa","Quebec","Romeo","Sierra","Tango","Uniform","Victor","Whiskey","X-ray","Yankee","Zulu"];
const LET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const wrap = n => ((n % 360) + 360) % 360;
const pad3 = n => String(n).padStart(3, "0");
const NW = ["zero","one","two","three","four","five","six","seven"];
const CAP = s => s[0].toUpperCase() + s.slice(1);

const LINECODES = {
  3:{ A:"Urgent", B:"Urgent-Surgical", C:"Priority", D:"Routine", E:"Convenience" },
  4:{ A:"None", B:"Hoist", C:"Extraction equipment", D:"Ventilator" },
  6:{ N:"No enemy in the area", P:"Possibly enemy in the area", E:"Enemy in the area, approach with caution", X:"Enemy in the area, armed escort required" },
  7:{ A:"Panels", B:"Pyrotechnic signal", C:"Smoke signal", D:"None", E:"Other" },
  8:{ A:"US military", B:"US civilian", C:"Non-US military", D:"Non-US civilian", E:"Enemy prisoner of war" }
};
const SAL = { S:"Size: how many", A:"Activity: what they are doing", L:"Location: where they are", U:"Unit: who they are", T:"Time: when you saw them", E:"Equipment: weapons, vehicles, gear" };
const MST = { M:"Mechanism of injury", I:"Injuries", S:"Signs and symptoms", T:"Treatment given" };
const MAR = { M:"Massive hemorrhage", A:"Airway", R:"Respiration", C:"Circulation", H:"Head injury and Hypothermia", E:"Everything else" };
const letterQ = (name, map) => () => { const k = pick(Object.keys(map)); return { q:`In ${name}, what does '${k}' stand for?`, a:map[k], w:uniq(Object.keys(map).map(x => map[x]), map[k], 3) }; };
const orderQ = (what, list) => () => { const n = rnd(0, list.length - 1); return { q:`${what} number ${n + 1}?`, a:list[n], w:uniq(list, list[n], 3) }; };

const GEN = {
 sg1:[
  () => { const k = pick([3,4,6,7,8]), c = pick(Object.keys(LINECODES[k])); return { q:`9-line, line ${k}: what does code ${c} mean?`, a:LINECODES[k][c], w:uniq(Object.values(LINECODES[k]), LINECODES[k][c], 3) }; },
  () => { const k = pick([3,4,6,7,8]), c = pick(Object.keys(LINECODES[k])); const codes = Object.keys(LINECODES[k]); return { q:`9-line, line ${k}: which code means '${LINECODES[k][c]}'?`, a:c, w:uniq(codes, c, 3) }; },
  () => { const l = rnd(1, 4), a = rnd(1, 3); const right = `${CAP(NW[l])} Lima, ${NW[a]} Alpha`; return { q:`${l} patients cannot walk and ${a} can walk. How do you send line 5?`, a:right, w:uniq([`${CAP(NW[a])} Lima, ${NW[l]} Alpha`, `${CAP(NW[l])} Alpha, ${NW[a]} Lima`, `${CAP(NW[l + a])} Lima`, `${CAP(NW[l])} Lima, ${NW[a + 1]} Alpha`], right, 3) }; },
  () => { const u = rnd(1, 3), p = rnd(1, 3); const right = `${CAP(NW[u])} Alpha, ${NW[p]} Charlie`; return { q:`${u} urgent patients and ${p} priority patients. How do you send line 3?`, a:right, w:uniq([`${CAP(NW[u])} Charlie, ${NW[p]} Alpha`, `${CAP(NW[u])} Bravo, ${NW[p]} Charlie`, `${CAP(NW[p])} Alpha, ${NW[u]} Charlie`, `${CAP(NW[u])} Alpha, ${NW[p]} Delta`], right, 3) }; },
  () => { const g = digitStr(4, true) + " " + digitStr(4, false); const right = "Line one, grid " + sayDigits(g.split(" ")[0]) + ", " + sayDigits(g.split(" ")[1]) + "."; const wr = wrongDigits(g.replace(" ", "")); return { q:`Say line 1 for a pickup at grid ${g}.`, a:right, w:wr.map(x => "Line one, grid " + x.split(" ").slice(0, 4).join(" ") + ", " + x.split(" ").slice(4).join(" ") + ".") }; },
  () => { const t = pick([["C","4 hours"],["D","24 hours"]]); const right = `${t[0]} (${LINECODES[3][t[0]]})`; return { q:`Which precedence is for evacuation within ${t[1]}?`, a:right, w:["A (Urgent)","B (Urgent-Surgical)","E (Convenience)", t[0] === "C" ? "D (Routine)" : "C (Priority)"].slice(0, 3) }; }
 ],
 sg2:[
  () => { const s = digitStr(rnd(4, 6), true); return { q:`How do you say ${s} on the radio?`, a:sayDigits(s), w:wrongDigits(s) }; },
  () => { const a = digitStr(4, true), b = digitStr(4, false); const right = sayDigits(a) + ", " + sayDigits(b); return { q:`How do you say grid ${a} ${b} on the radio?`, a:right, w:wrongDigits(a + b).map(x => x.split(" ").slice(0, 4).join(" ") + ", " + x.split(" ").slice(4).join(" ")) }; },
  () => { const t = pad3(rnd(0, 23)).slice(1) + pad3(rnd(0, 59)).slice(1); const right = sayDigits(t) + " hours"; return { q:`How do you say ${t} (24-hour time) on the radio?`, a:right, w:wrongDigits(t).map(x => x + " hours") }; },
  () => { const f = rnd(30, 88) + "." + rnd(0, 9); return { q:`How do you say a frequency of ${f} on the radio?`, a:sayDigits(f), w:wrongDigits(f) }; },
  () => { const w = Array.from({ length: 3 }, () => pick(LET.split(""))); const right = w.map(c => PHON[LET.indexOf(c)]).join(", "); const wr = new Set(); while (wr.size < 3) { const i = rnd(0, 2); const c = pick(LET.split("")); const arr = w.map(x => x); arr[i] = c; const t = arr.map(x => PHON[LET.indexOf(x)]).join(", "); if (t !== right) wr.add(t); } return { q:`Spell ${w.join("")} in the phonetic alphabet.`, a:right, w:[...wr] }; },
  () => { const i = rnd(0, 25); return { q:`Which letter does '${PHON[i]}' stand for?`, a:LET[i], w:uniq(LET.split(""), LET[i], 3) }; },
  () => { const i = rnd(0, 25); return { q:`Which phonetic word stands for the letter ${LET[i]}?`, a:PHON[i], w:uniq(PHON, PHON[i], 3) }; }
 ],
 sg3:[ letterQ("SALUTE", SAL), letterQ("MIST", MST),
  orderQ("In a call for fire, which element is", ["Observer identification","Warning order","Target location","Target description","Method of engagement","Method of fire and control"]),
  () => { const t = rnd(1, 3); const r = [["Observer identification and warning order"],["Target location"],["Target description, method of engagement, and method of fire and control"]]; const right = r[t - 1][0]; return { q:`What is in transmission ${t} of a call for fire?`, a:right, w:uniq(r.map(x => x[0]).concat(["Corrections and end of mission"]), right, 3) }; } ],
 sg4:[ letterQ("MARCHE", MAR), orderQ("In MARCHE, which step is", Object.values(MAR)) ],
 sg5:[
  () => { const az = rnd(0, 359); const right = pad3(wrap(az + 180)); return { q:`Your azimuth to a point is ${az} degrees. What is the back azimuth?`, a:right, w:uniq([pad3(wrap(az + 90)), pad3(wrap(az - 90)), pad3(az), pad3(wrap(az + 170)), pad3(wrap(360 - az))], right, 3) }; },
  () => { const ang = rnd(2, 18), east = Math.random() < .5, mag = rnd(20, 330); const right = pad3(wrap(mag + (east ? ang : -ang))); return { q:`The G-M angle is ${ang} degrees ${east ? "easterly" : "westerly"}. Your magnetic azimuth is ${mag}. What is the grid azimuth?`, a:right, w:uniq([pad3(wrap(mag + (east ? -ang : ang))), pad3(mag), pad3(wrap(mag + 2 * ang)), pad3(wrap(mag - 2 * ang))], right, 3) }; },
  () => { const ang = rnd(2, 18), east = Math.random() < .5, grid = rnd(20, 330); const right = pad3(wrap(grid + (east ? -ang : ang))); return { q:`The G-M angle is ${ang} degrees ${east ? "easterly" : "westerly"}. The grid azimuth from the map is ${grid}. What magnetic azimuth do you set on the compass?`, a:right, w:uniq([pad3(wrap(grid + (east ? ang : -ang))), pad3(grid), pad3(wrap(grid + 2 * ang)), pad3(wrap(grid - 2 * ang))], right, 3) }; },
  () => { const sc = pick([[25000, 250],[50000, 500]]), cm = rnd(2, 14); const m = cm * sc[1]; const fmt = v => v >= 1000 ? (v / 1000) + " km" : v + " m"; const right = fmt(m); return { q:`On a 1:${sc[0].toLocaleString("en-US")} map, ${cm} cm is how far on the ground?`, a:right, w:uniq([fmt(cm * (sc[1] === 250 ? 500 : 250)), fmt(cm * 100), fmt(cm * sc[1] * 2), fmt(cm * sc[1] / 2 + 100)], right, 3) }; },
  () => { const pc = rnd(55, 70), d = rnd(2, 12) * 100; const right = String(pc * d / 100); return { q:`Your pace count is ${pc} double steps per 100 meters. How many double steps to go ${d} meters?`, a:right + " double steps", w:uniq([String(pc * d / 100 + pc), String(pc * d / 100 - pc), String(pc * d / 10), String(d)], right, 3).map(x => x + " double steps") }; },
  () => { const ci = pick([5, 10, 20]), base = pick([100, 200, 300, 500]), k = rnd(2, 6); const right = base + k * ci; return { q:`The contour interval is ${ci} m. You are ${k} contour lines above the ${base} m line. What is your elevation?`, a:right + " m", w:uniq([base + (k + 1) * ci, base + (k - 1) * ci, base + k * 5 + ci, base - k * ci], right, 3).map(x => x + " m") }; },
  () => { const az = rnd(0, 359), t = pick([[90, "turn right 90 degrees"],[-90, "turn left 90 degrees"],[180, "do an about-face"]]); const right = pad3(wrap(az + t[0])); return { q:`You face azimuth ${pad3(az)} and ${t[1]}. What is your new azimuth?`, a:right, w:uniq([pad3(wrap(az - t[0])), pad3(wrap(az + 45)), pad3(wrap(az + 270)), pad3(az)], right, 3) }; }
 ],
 sg7:[ orderQ("The troop leading steps: which is step", ["Receive the mission","Issue a warning order","Make a tentative plan","Start movement","Reconnoiter","Complete the plan","Issue the order","Supervise"]),
  orderQ("The five-paragraph order: which paragraph is", ["Situation","Mission","Execution","Sustainment","Command and signal"]) ],
 sg10:[
  () => { const p = pick([10, 12, 13, 15, 18, 20]), mi = rnd(3, 12); const tot = p * mi, f = n => Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0") + ":00"; const right = f(tot); return { q:`At ${p} minutes per mile, how long does ${mi} miles take?`, a:right, w:uniq([f(tot + p), f(tot - p), f(tot + 2 * p), f(tot + 10)], right, 3) }; },
  () => { const x = pick([10, 15, 20, 25, 30, 40]); const inc = x / 10; const right = `${x + inc} miles`; return { q:`Last week you rucked ${x} miles. What is the most you should add this week, at about 10 percent?`, a:`Up to ${right} total`, w:uniq([`${x * 2} miles`, `${x + 2 * inc} miles`, `${x + 5} miles`, `${x + inc * 3} miles`], right, 3).map(v => `Up to ${v} total`) }; }
 ]
};
const genOne = id => { const g = GEN[id]; return g ? pick(g)() : null; };
const genSet = (id, n) => { const g = GEN[id]; if (!g) return []; const out = [], seen = new Set(); let t = 0; while (out.length < n && t++ < n * 8) { const f = g[out.length % g.length]; const q = (t % 2 ? pick(g) : f)(); if (!seen.has(q.q)) { seen.add(q.q); out.push(q); } } return out; };
/* ============ END EXTRA ============ */

/* ============ RHODES ISLAND FIELD LIBRARY ============ */
const RFIELDS = [
 { id:"rf1", code:"RF.1", title:"Medicine & Public Health", quals:"Doctors, nurses, medics, pharmacists, dentists, midwives, vets, health workers",
   blurb:"Keep people alive and healthy, and keep modern medicine going: clean care, medicine stocks, records, and the skills to teach others.",
   ref:[
    {h:"Mission", p:"Stop deaths from injury and disease in the first weeks, then rebuild a health system: a clinic, supplies, trained helpers, and records. Most early deaths come from bleeding, dirty water, infection, and untreated long-term illness, so those come first."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Trauma care with MARCHE (SG.4). Clean water, handwashing, and latrines (RF.2). A clinic space apart from sleeping areas. Isolate sick people. Count medicines, supplies, and trained people."],
      ["First year","List every patient who needs daily medicine, because their supply runs out first. Mother and child care, clean childbirth, child nutrition checks, dental pain care, mental health support. Train community health workers."],
      ["Years 2 to 5","Make what you can: oral rehydration solution, soap, clean bandages. Rebuild sterilizing, microscopy, simple surgery, and a vaccine cold chain. Start apprenticeships so skills are passed on."],
      ["Long term","Medical school by apprenticeship and teaching books, laboratories, medicine production, and a working hospital."]
    ]},
    {h:"Core knowledge", list:[
      "Treat life threats in order with MARCHE (SG.4), and sort casualties by urgency (triage).",
      "Diarrheal disease is a major killer. Dehydration is treated with oral rehydration solution: 1 liter of clean water with 6 level teaspoons of sugar and half a level teaspoon of salt. Measure level. Never add extra salt.",
      "Clean hands, clean water, and safe waste disposal prevent more disease than any medicine (RF.2).",
      "Sterilize instruments with steam under pressure (an autoclave or pressure cooker). Boiling alone does not kill all spores.",
      "Antibiotics cannot be easily remade, so use them only when needed. Misuse breeds resistant germs.",
      "Clean childbirth: clean hands, clean surface, clean cord tie, and a clean blade.",
      "Keep a written record of every patient, treatment, and medicine given, with dates."
    ]},
    {h:"Skills to train now", list:[
      "Stop the Bleed, CPR and AED, and a Red Cross or equivalent first aid course.",
      "Wilderness first aid or EMT, and a tactical casualty care course if you can.",
      "Community health worker training, midwifery or childbirth basics, and dental assistant skills.",
      "Teaching others: a health worker who can teach multiplies the clinic."
    ]},
    {h:"Bring and keep ready", list:[
      "Your own medical kit, instruments, stethoscope, blood pressure cuff, thermometer, pulse oximeter, and sterile gloves.",
      "Any medicine you rely on every day, with its written name and dose.",
      "Printed medical references (see below). Do not rely on a phone alone.",
      "Notebooks and pencils for patient records."
    ]},
    {h:"Reference library", list:[
      "Where There Is No Doctor, Where There Is No Dentist, A Book for Midwives, Where Women Have No Doctor, and Helping Health Workers Learn (Hesperian Health Guides).",
      "Pocket Where There Is No Doctor: First Aid, and A Community Guide to Environmental Health (Hesperian).",
      "The WHO Model List of Essential Medicines, which lists the core medicines a basic health system needs.",
      "Medical Wikipedia and other health collections for the Kiwix offline reader.",
      "The health chapter of the Sphere Handbook."
    ]},
    {h:"Works with", p:"RF.2 water and sanitation, RF.3 food and nutrition, RF.8 materials (soap, bandages), RF.6 power for refrigeration, and RF.11 for records and rationing."}
   ],
   cards:[
    ["Which problem do you treat first in MARCHE?","Massive bleeding."],
    ["What is triage?","Sorting casualties by urgency so the most lives are saved."],
    ["What is the home recipe for oral rehydration solution?","1 liter clean water, 6 level teaspoons sugar, half a level teaspoon salt."],
    ["Why must you measure oral rehydration salt level and never add extra?","Too much salt is dangerous."],
    ["Which diseases spread fast when water and sanitation fail?","Diarrheal diseases such as cholera, typhoid, and dysentery."],
    ["What is the reliable way to sterilize instruments?","Steam under pressure: an autoclave or pressure cooker."],
    ["Does boiling alone sterilize instruments?","No. It does not kill all spores."],
    ["Which patients should you list first because their medicine runs out first?","People who need daily medicine, such as insulin, heart, blood pressure, seizure, and asthma patients."],
    ["Why use antibiotics only when needed?","They cannot be easily remade, and misuse breeds resistant germs."],
    ["What four things must be clean in childbirth?","Hands, surface, cord tie, and blade."],
    ["How many medicines are on the 2025 WHO Essential Medicines List?","Over 520."],
    ["Which Hesperian book is a general village health manual?","Where There Is No Doctor."],
    ["Which Hesperian book covers teeth?","Where There Is No Dentist."],
    ["Which two habits prevent the most disease for the least cost?","Clean drinking water and handwashing with soap."],
    ["Why keep patient records?","So treatment, doses, and outcomes are not lost when staff change."],
    ["Where should the clinic be placed?","Apart from sleeping areas, with separate space for sick people."]
   ]},

 { id:"rf2", code:"RF.2", title:"Water, Sanitation & Hygiene", quals:"Plumbers, water-plant operators, public health, civil engineers, environmental health",
   blurb:"Clean water and safe waste disposal. The first systems to build, and the ones that prevent the most deaths.",
   ref:[
    {h:"Mission", p:"Give every person enough safe water, keep human waste away from water and food, and make handwashing normal. Fix this first and everything else is easier."},
    {h:"Planning numbers (Sphere Handbook)", cols:["Item","Number"], rows:[
      ["Water use per person per day","At least 15 liters for drinking, cooking, and hygiene. Survival minimum at the very start of an emergency is about 7.5 liters."],
      ["People per toilet","No more than 20 in an emergency."],
      ["People per hand pump or well","About 500 per hand pump. About 250 per tap."],
      ["Soap","About 250 grams per person per month."],
      ["Covered living space","About 3.5 square meters per person."],
      ["Food energy","About 2,100 kilocalories per person per day."]
    ]},
    {h:"Making water safe", list:[
      "First, protect the source and let muddy water settle, then pour it through a clean cloth. Cloudy water is harder to disinfect.",
      "Boil to a rolling boil for 1 minute, or 3 minutes at high elevation (above about 2,000 meters or 6,500 feet).",
      "Chlorine: use unscented household bleach and follow a current CDC or EPA dosing table, because bleach strength varies. Wait 30 minutes. There should be a faint chlorine smell.",
      "A hollow-fiber or ceramic filter removes germs, but not all chemicals. Treat after filtering if the source is doubtful.",
      "Store treated water in clean, covered, narrow-necked containers and draw it with a clean cup or tap.",
      "Never mix bleach with ammonia or acids. It makes toxic gas."
    ]},
    {h:"Sanitation", list:[
      "Use pit latrines or pour-flush toilets, not flush toilets, which need a lot of water.",
      "Put latrines at least 30 meters from any water source and downhill of it, and never where flooding can reach them.",
      "Wash hands with soap after the toilet and before handling food.",
      "Bury or burn trash away from water. Keep food covered and store it off the ground to limit flies and rats.",
      "Protect springs and wells with a cap, a drain, and a fence against animals."
    ]},
    {h:"Skills to train now", list:[
      "Water treatment and distribution operator courses.",
      "Basic plumbing, pipe fitting, and pump repair.",
      "Environmental health inspection, and hand-dug well and spring protection."
    ]},
    {h:"Bring and keep ready", list:[
      "Water filters and spare cartridges, chlorine or purification tablets, and clean storage containers.",
      "Test strips for chlorine and pH, a thermometer, and a water bottle.",
      "Pipe, fittings, a hand pump if you have one, and a shovel."
    ]},
    {h:"Reference library", list:[
      "The Sphere Handbook, water supply, sanitation, and hygiene chapter.",
      "WEDC guides and technical briefs: household water storage, an introduction to pit latrines, protecting a spring, lining a hand-dug well, and rainwater collection.",
      "Practical Action technical briefs on water and sanitation, including compost toilets.",
      "A Community Guide to Environmental Health (Hesperian)."
    ]},
    {h:"Works with", p:"RF.1 health, RF.4 construction (latrines, cisterns), RF.5 pumps and pipes, RF.6 power for pumping."}
   ],
   cards:[
    ["How much water per person per day is the Sphere planning minimum?","At least 15 liters."],
    ["What is the survival minimum at the start of an emergency?","About 7.5 liters per person per day."],
    ["How many people per toilet in an emergency?","No more than 20."],
    ["How many people can one hand pump serve?","About 500."],
    ["How long do you boil water?","1 minute at a rolling boil, or 3 minutes at high elevation."],
    ["Above what elevation do you boil for 3 minutes?","About 2,000 meters (6,500 feet)."],
    ["How long should chlorinated water stand before drinking?","30 minutes."],
    ["Why let muddy water settle and strain it first?","Cloudy water is harder to disinfect."],
    ["What must you never mix with bleach?","Ammonia or acids, because they make toxic gas."],
    ["How far should a latrine be from a water source?","At least 30 meters, downhill of it."],
    ["Why use pit latrines instead of flush toilets?","Flush toilets use a lot of water."],
    ["When do you wash hands with soap?","After the toilet and before handling food."],
    ["How much soap is planned per person per month?","About 250 grams."],
    ["Why protect a spring with a cap and a fence?","To keep out animals and runoff."],
    ["How should treated water be stored?","In clean, covered, narrow-necked containers."]
   ]},

 { id:"rf3", code:"RF.3", title:"Agriculture & Food", quals:"Farmers, ranchers, gardeners, food scientists, cooks, bakers, butchers",
   blurb:"Grow, store, and preserve enough food, keep seeds alive, and build soil that will feed the next generation.",
   ref:[
    {h:"Mission", p:"Feed everyone this season, and make sure there is enough seed and healthy soil for next season and the years after."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Count stored food and plan rations. Protect it from rats and damp. Plant fast crops such as radishes and leafy greens. Save every seed from what you eat."],
      ["First year","Grow calories first: potatoes, beans, corn, squash, and grains suited to your climate. Keep small livestock. Preserve the harvest by drying, salting, fermenting, and pressure canning."],
      ["Years 2 to 5","Rotate crops, compost, and plant nitrogen-fixing legumes. Plant orchards. Add irrigation, a grain mill, and animal power or a repaired tractor."],
      ["Long term","Seed banks, plant breeding for local conditions, food surplus for trade, and an agricultural school."]
    ]},
    {h:"Core knowledge", list:[
      "Open-pollinated and heirloom plants grow true from saved seed. Hybrid seed saved from hybrid plants usually does not.",
      "Store seed cool, dry, and sealed. Viability varies: eggplant and melon seed can last about 5 years, onion and sweet corn seed about 1 year, and many others 2 to 3 years.",
      "Germination test: put 10 seeds on a damp paper towel and count how many sprout. 8 of 10 is 80 percent.",
      "Squash and corn cross easily, so separate varieties or hand-pollinate squash to keep seed pure.",
      "Soil fertility comes from compost, manure, ash, and legumes. Rotate crops to break pest cycles.",
      "Low-acid foods (meat, vegetables, beans) must be pressure canned. A boiling-water bath is only safe for high-acid foods such as fruit and pickles. Never taste to check. Throw out swollen cans or jars that spurt or smell wrong.",
      "Plan about 2,100 kilocalories per person per day."
    ]},
    {h:"Skills to train now", list:[
      "Grow a garden through a full year, saving seed from at least three crops.",
      "Pressure canning, drying, fermenting, and curing, using a current USDA guide.",
      "Basic animal care, butchering, and milking, and soil testing."
    ]},
    {h:"Bring and keep ready", list:[
      "Open-pollinated seed for your zone, in sealed packets with the variety and year written on them.",
      "Hand tools: shovel, hoe, rake, a sickle or scythe, pruners, and a wheelbarrow if you can.",
      "Canning jars and spare lids, salt, a hand grain mill, and a notebook to log planting dates and yields."
    ]},
    {h:"Reference library", list:[
      "The Seed Garden (Seed Savers Exchange) and the Seed Savers Exchange seed-saving pages.",
      "The USDA Complete Guide to Home Canning.",
      "Practical Action technical briefs on agriculture and food processing.",
      "Your local extension service publications for your climate zone."
    ]},
    {h:"Works with", p:"RF.2 irrigation and clean wash water, RF.1 nutrition, RF.5 tools and machines, RF.8 soap and tanning, RF.11 distribution."}
   ],
   cards:[
    ["Which seeds grow true when saved?","Open-pollinated and heirloom varieties."],
    ["Why not save seed from hybrid plants?","The offspring usually do not match the parent."],
    ["How should seed be stored?","Cool, dry, and sealed."],
    ["How long do eggplant and melon seeds last?","About 5 years."],
    ["How long do onion and sweet corn seeds last?","About 1 year."],
    ["How do you test seed germination?","Sprout 10 seeds on a damp paper towel and count how many sprout."],
    ["10 seeds sprouted 8. What is the germination rate?","80 percent."],
    ["Which crops cross easily and need isolation?","Squash and corn."],
    ["Which foods must be pressure canned?","Low-acid foods: meat, vegetables, and beans."],
    ["Which foods are safe in a boiling-water bath?","High-acid foods such as fruit and pickles."],
    ["What do you do with a swollen can or a jar that spurts?","Throw it out. Never taste it."],
    ["How many kilocalories per person per day do you plan for?","About 2,100."],
    ["What gives soil nitrogen without fertilizer?","Legumes such as beans and peas, plus compost and manure."],
    ["Why rotate crops?","To break pest and disease cycles and keep soil fertile."],
    ["Why write the variety and year on seed packets?","So you know what it is and how old it is."]
   ]},

 { id:"rf4", code:"RF.4", title:"Construction & Shelter", quals:"Builders, carpenters, masons, architects, surveyors, plumbers, electricians (building)",
   blurb:"Safe, dry, warm shelter first, then the clinic, school, workshop, and storage that a community needs.",
   ref:[
    {h:"Mission", p:"Get everyone under a safe, dry, ventilated roof, then build the permanent structures the other fields depend on."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Check buildings before anyone enters them. Weatherproof the best ones with tarps. Plan about 3.5 square meters of covered space per person. Ventilation and fire safety."],
      ["First year","Use salvaged lumber, metal, and block. Build clinic space, storage, latrines, and workshops. Learn local earth building: adobe, rammed earth, and compressed earth block."],
      ["Years 2 to 5","Make lime, brick, and tile. Build durable foundations, drainage, and roofs. Add masonry and timber framing."],
      ["Long term","Cement and concrete, steel framing, water and sewer lines, and building codes based on loads and spans."]
    ]},
    {h:"Core knowledge", list:[
      "Every building needs a load path: roof to walls to foundation to ground.",
      "Keep water out. A good roof, overhangs, a raised foundation, and drainage matter more than the walls.",
      "Never run a stove, charcoal, or generator in a closed shelter. Carbon monoxide kills without warning.",
      "Do not enter a damaged building without an assessment. Look for sagging, cracks, and leaning walls.",
      "Trenches 5 feet (1.5 m) deep or more need shoring or a sloped side before anyone goes in.",
      "Use lime mortar for earth and soft masonry. Quicklime burns skin and eyes."
    ]},
    {h:"Skills to train now", list:[
      "Framing, masonry, roofing, and basic concrete work.",
      "Reading plans, surveying, and estimating materials.",
      "Licensed plumbing and electrical work, so you know safe practice."
    ]},
    {h:"Bring and keep ready", list:[
      "Hammer, hand saw, level, tape measure, chalk line, square, and a drill with spare batteries or a brace and bit.",
      "Nails, screws, tarps, rope, and work gloves.",
      "A building reference and any plans you have for small buildings."
    ]},
    {h:"Reference library", list:[
      "Practical Action technical briefs on construction and sustainable building materials.",
      "Open Source Ecology designs for a compressed earth block press and other building machines. Not every machine is finished, so test before you rely on it.",
      "A Community Guide to Environmental Health (Hesperian).",
      "Nuclear War Survival Skills, for expedient shelters."
    ]},
    {h:"Works with", p:"RF.2 latrines and cisterns, RF.5 tools and sawmills, RF.6 wiring, RF.8 lime, brick, and glass."}
   ],
   cards:[
    ["How much covered space per person do you plan for?","About 3.5 square meters."],
    ["What is a load path?","The route weight takes from the roof through the walls and foundation into the ground."],
    ["What matters more than the walls for a lasting building?","Keeping water out: roof, overhangs, raised foundation, and drainage."],
    ["Why never run a stove or generator in a closed shelter?","Carbon monoxide kills without warning."],
    ["What do you check before entering a damaged building?","Sagging, cracks, and leaning walls."],
    ["How deep must a trench be before it needs shoring or a sloped side?","5 feet (1.5 meters)."],
    ["What is compressed earth block?","A block pressed from damp soil, often with a little lime or cement, used for walls."],
    ["Why use lime mortar with earth and soft masonry?","It is flexible and compatible with them."],
    ["What is the danger of quicklime?","It burns skin and eyes."],
    ["Name three earth building methods.","Adobe, rammed earth, and compressed earth block."],
    ["Why raise a foundation off the ground?","To keep damp and floodwater away from the walls."]
   ]},

 { id:"rf5", code:"RF.5", title:"Engineering & Mechanics", quals:"Mechanical, civil, industrial and automotive engineers, machinists, welders, mechanics, farm and diesel techs",
   blurb:"Keep machines running, build tools, and rebuild the ability to make parts. The machine shop is the heart of restarting industry.",
   ref:[
    {h:"Mission", p:"Repair first, make second. Keep every working machine, vehicle, and pump alive, and build a workshop that can make the parts that wear out."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Inventory vehicles, generators, pumps, and tools. Protect fuel and batteries. Collect fasteners, belts, hoses, bearings, and hand tools."],
      ["First year","Set up a workshop: bench, vise, drill press, grinder, and welder. Learn to repair engines and pumps. Make simple parts by hand."],
      ["Years 2 to 5","A lathe is the machine that makes machines. Cast and machine gears, shafts, and bushings. Build waterwheels, pumps, and presses."],
      ["Long term","Precision measurement, standard threads and fits, hydraulics, a foundry and forge, and eventually repeatable manufacturing."]
    ]},
    {h:"Core knowledge", list:[
      "Simple machines (lever, wheel, inclined plane, pulley, screw) are the basis of all machines.",
      "Standard threads and fasteners make parts interchangeable, so keep every fastener and sort it.",
      "Lubrication and cooling prevent most wear. Check oil and grease before running anything.",
      "Welding gives off fumes. Weld outdoors or with ventilation, wear eye protection, and never weld on a container that held fuel or chemicals. Galvanized metal fumes cause metal fume fever.",
      "Fuel: gasoline goes stale in months without treatment, while diesel stores longer. Keep fuel in approved containers away from buildings.",
      "Measure twice. Calipers and a micrometer are worth more than a big machine you cannot control."
    ]},
    {h:"Skills to train now", list:[
      "Welding (stick, MIG), basic machining on a lathe and mill, and hand tool use.",
      "Diesel and gasoline engine repair, small engines, and hydraulics.",
      "Reading engineering drawings and doing basic strength and load calculations."
    ]},
    {h:"Bring and keep ready", list:[
      "Wrench and socket sets, pliers, files, hacksaw, hammers, a multimeter, calipers, and a tap and die set.",
      "Spare parts for the vehicles and generators you rely on: filters, belts, hoses, and fuses.",
      "A machinist's reference (such as Machinery's Handbook) and repair manuals for your vehicles."
    ]},
    {h:"Reference library", list:[
      "US Army TC 9-524, Fundamentals of Machine Tools, a public training manual on lathes, mills, and drills.",
      "Open Source Ecology's Global Village Construction Set, a set of open designs for 50 machines. It is not all finished, so treat it as a starting library.",
      "The Knowledge by Lewis Dartnell, for how to rebuild key technologies."
    ]},
    {h:"Works with", p:"RF.4 sawmills and block presses, RF.6 generators and wiring, RF.8 metals, RF.3 farm tools."}
   ],
   cards:[
    ["What is the machine that makes other machines?","The lathe."],
    ["What are the five simple machines?","Lever, wheel and axle, inclined plane, pulley, and screw."],
    ["Why standardize and sort fasteners?","So parts are interchangeable and repairs are possible."],
    ["What prevents most mechanical wear?","Lubrication and cooling."],
    ["What must you never weld on?","A container that held fuel or chemicals."],
    ["What do galvanized metal fumes cause?","Metal fume fever."],
    ["Which fuel stores longer, gasoline or diesel?","Diesel."],
    ["What do you do first when starting a machine?","Check oil, grease, and guards."],
    ["Which measuring tools should every workshop have?","Calipers and a micrometer."],
    ["What do you do first: repair or make new?","Repair. Make new only when you cannot repair."],
    ["Where do you weld?","Outdoors or with good ventilation, with eye protection."]
   ]},

 { id:"rf6", code:"RF.6", title:"Energy & Electrical Power", quals:"Electricians, linemen, power-plant and solar technicians, electrical engineers, HVAC",
   blurb:"Reliable power for pumps, refrigeration, radios, light, and the workshop. Start small, protect what matters, and build up.",
   ref:[
    {h:"Mission", p:"Keep the critical loads running: water pumps, medical refrigeration, radios, lights, and the workshop. Then add generation that can be maintained locally."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","List critical loads and cut waste. Set up solar panels, a charge controller, and batteries for radios, lights, and the medical refrigerator. Store fuel safely."],
      ["First year","Add small wind, micro-hydro, or biogas where the resource is. Run wiring safely. Teach everyone electrical safety."],
      ["Years 2 to 5","Rebuild batteries, rewind motors and generators, and run a small local grid for the most important buildings."],
      ["Long term","Larger hydro and wind, reliable storage, and repair of the equipment you cannot yet make."]
    ]},
    {h:"Core knowledge", list:[
      "Ohm's law: volts = amps times ohms. Power in watts = volts times amps.",
      "Energy in watt-hours = watts times hours. Battery watt-hours = amp-hours times volts.",
      "Size solar by daily watt-hours needed, divided by the hours of full sun, with a margin for losses.",
      "Use the right wire gauge, and fuse or breaker every circuit close to the source.",
      "Never connect a generator to building wiring without a transfer switch. Power can flow back and kill line workers.",
      "Run generators outdoors, at least 20 feet from doors and windows. Carbon monoxide kills.",
      "Treat every wire as live until you test it. Lock out and tag the switch."
    ]},
    {h:"Skills to train now", list:[
      "Licensed electrician training, so you know the code and safe practice.",
      "Solar and battery system installation, and generator maintenance.",
      "Reading a meter and finding faults with a multimeter."
    ]},
    {h:"Bring and keep ready", list:[
      "Multimeter, wire strippers, crimpers, screwdrivers, electrical tape, and a non-contact voltage tester.",
      "A small solar kit: panels, charge controller, battery, and inverter, plus 12 V lights.",
      "Fuses, wire, connectors, and a fuel-safe generator if you have one."
    ]},
    {h:"Reference library", list:[
      "Practical Action technical briefs on energy: batteries, biogas, biomass, wind, solar thermal, and solar water heating.",
      "The Knowledge by Lewis Dartnell, for the principles of power generation and storage.",
      "Your local electrical code and a basic electronics text."
    ]},
    {h:"Works with", p:"RF.2 pumping, RF.1 cold chain, RF.7 radios and computers, RF.5 generators and motors."}
   ],
   cards:[
    ["What is Ohm's law?","Volts equal amps times ohms."],
    ["What is the formula for power?","Watts equal volts times amps."],
    ["How do you find energy in watt-hours?","Watts times hours."],
    ["How do you find battery watt-hours?","Amp-hours times volts."],
    ["Why use a transfer switch with a generator?","To stop power flowing back into the grid and killing line workers."],
    ["How far from doors and windows must a generator run?","At least 20 feet, outdoors."],
    ["What do you do before touching a wire?","Test it. Treat every wire as live until you do."],
    ["Where do you place a fuse or breaker?","Close to the power source."],
    ["Why list critical loads first?","So limited power goes to what matters most."],
    ["Which loads come first in a power plan?","Water pumps, medical refrigeration, radios, lights, and the workshop."],
    ["How do you size solar panels?","Daily watt-hours needed divided by hours of full sun, plus a margin for losses."]
   ]},

 { id:"rf7", code:"RF.7", title:"Electronics, Communications & Computing", quals:"Radio operators, IT and network staff, electrical technicians, programmers, data and library staff",
   blurb:"Keep long-range communication, keep electronics repairable, and keep the world's knowledge available offline.",
   ref:[
    {h:"Mission", p:"Keep a working communications network, keep computers and radios repairable, and make sure the knowledge saved on them survives."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Set up radio contact on a PACE plan (SG.2). Power radios from solar. Keep a log of every message. Load offline libraries on a laptop or a small server."],
      ["First year","Link communities by licensed amateur radio, short-range handhelds, and local mesh. Repair what breaks. Build a stock of common spare parts."],
      ["Years 2 to 5","Keep a few computers alive for records and design work. Print a paper copy of the most important data. Train young operators."],
      ["Long term","Rebuild electronics repair, wire and radio networks, and eventually circuit manufacturing."]
    ]},
    {h:"Core knowledge", list:[
      "VHF and UHF handhelds reach a few miles. High-frequency (HF) radio reaches across regions and the world when conditions allow.",
      "In the US, an amateur radio license is needed to operate. The Technician exam has 35 questions and covers VHF and UHF. General class adds long-distance HF.",
      "A half-wave dipole antenna is about 468 divided by the frequency in MHz, in feet, in total length.",
      "Wavelength in meters is about 300 divided by the frequency in MHz.",
      "Radio security: keep messages short, use call signs, and never say names, plans, or locations in the clear (SG.2).",
      "Back up data in three places. Spinning drives and flash storage both fail, so power them on from time to time and print what you cannot afford to lose.",
      "A Raspberry Pi with the Kiwix reader can serve a whole library to phones over a local Wi-Fi hotspot, with no internet."
    ]},
    {h:"Skills to train now", list:[
      "Get an amateur radio license (Technician, then General).",
      "Soldering, reading a schematic, and basic component-level repair.",
      "Setting up a local network and an offline server."
    ]},
    {h:"Bring and keep ready", list:[
      "Handheld radios, spare batteries, a wire antenna and coax, and a solar charger.",
      "Soldering iron, multimeter, and common spare parts.",
      "A laptop or small server, external drives, and an e-reader loaded with your library."
    ]},
    {h:"Reference library", list:[
      "ARRL Ham Radio License Manual and the ARRL Handbook.",
      "Kiwix offline reader and its content library.",
      "Project Gutenberg offline catalogs, and manuals saved from the Internet Archive."
    ]},
    {h:"Works with", p:"RF.6 power, RF.9 libraries and teaching, RF.11 logistics and reports, and the radio standards in SG.1 to SG.3."}
   ],
   cards:[
    ["Roughly how far do VHF and UHF handhelds reach?","A few miles, depending on terrain."],
    ["Which radio band reaches across regions and the world?","High frequency (HF)."],
    ["How many questions are on the Technician amateur radio exam?","35."],
    ["Which license class adds long-distance HF privileges?","General."],
    ["What is the length of a half-wave dipole in feet?","About 468 divided by the frequency in MHz."],
    ["How do you find wavelength in meters?","About 300 divided by the frequency in MHz."],
    ["How many copies of important data should you keep?","At least three, in different places."],
    ["Why print the most important data?","Drives and flash storage fail."],
    ["What can a Raspberry Pi with Kiwix do?","Serve an offline library to phones over a local Wi-Fi hotspot."],
    ["What should never be said on the radio in the clear?","Names, plans, and locations."],
    ["What is PACE?","Primary, Alternate, Contingency, Emergency communication plan."]
   ]},

 { id:"rf8", code:"RF.8", title:"Chemistry, Materials & Manufacturing", quals:"Chemists, chemical and materials engineers, lab techs, potters, glassmakers, tanners, textile workers, paper makers",
   blurb:"Make the basic materials of civilization from what is around you: soap, lime, ceramics, glass, paper, leather, cloth, charcoal, and metal.",
   ref:[
    {h:"Mission", p:"Find and safely store existing chemicals, then learn to make the everyday materials that every other field needs."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Find and label chemicals in schools, hospitals, water plants, and stores. Store them safely. Make charcoal and wood ash."],
      ["First year","Soap from fat and lye, whitewash, leather and cloth repair, rope, and simple ceramics and bricks."],
      ["Years 2 to 5","Lime (limestone burned and slaked), tile, glass, paper, and iron from a small furnace."],
      ["Long term","Better metals, standard materials, and a working chemistry lab."]
    ]},
    {h:"Core knowledge", list:[
      "Wear eye protection and gloves. Lye (made by leaching wood ash) and quicklime are caustic.",
      "Never mix bleach with ammonia or acids. Never store chemicals in food containers or leave them unlabeled.",
      "Soap is made by reacting fat with lye.",
      "Lime is made by burning limestone to quicklime and then slaking it with water. It is used for mortar, plaster, whitewash, and sanitation.",
      "Glass is made from sand, soda ash, and lime, and needs high heat.",
      "Charcoal is made by heating wood with little air. It is a key fuel for metals.",
      "Work outdoors or with good ventilation. Keep fires and chemicals apart."
    ]},
    {h:"Skills to train now", list:[
      "Lab safety and chemical handling, and reading safety data sheets.",
      "Pottery and kiln firing, soap making, and basic metalworking.",
      "Textile skills: spinning, weaving, sewing, and tanning."
    ]},
    {h:"Bring and keep ready", list:[
      "Safety goggles, gloves, and a respirator, plus a fire extinguisher.",
      "A scale, pH strips, thermometer, graduated cylinders, and labeled containers.",
      "A chemistry reference and your own lab notes."
    ]},
    {h:"Reference library", list:[
      "The Knowledge by Lewis Dartnell, which covers materials, chemistry, and manufacturing from scratch.",
      "Practical Action technical briefs on small-scale manufacturing and food processing.",
      "Old technical books on Project Gutenberg and the Internet Archive."
    ]},
    {h:"Works with", p:"RF.1 soap and disinfectants, RF.4 lime and brick, RF.5 metals and casting, RF.3 tanning and preservation."}
   ],
   cards:[
    ["How is soap made?","By reacting fat with lye."],
    ["Where does lye come from without a store?","Leaching water through wood ash."],
    ["How is lime made?","Burn limestone to quicklime, then slake it with water."],
    ["What is lime used for?","Mortar, plaster, whitewash, and sanitation."],
    ["What is glass made from?","Sand, soda ash, and lime, melted at high heat."],
    ["How is charcoal made?","By heating wood with very little air."],
    ["What must you never mix with bleach?","Ammonia or acids."],
    ["Why label every container?","To prevent mistakes and accidental poisoning."],
    ["Why wear eye protection with lye and quicklime?","Both are caustic and burn eyes and skin."],
    ["What is the first chemical task in a collapse?","Find, label, and safely store existing chemicals."]
   ]},

 { id:"rf9", code:"RF.9", title:"Science, Education & Knowledge Preservation", quals:"Teachers, professors, librarians, archivists, scientists, researchers, students",
   blurb:"No knowledge is lost, and the next generation can read, count, think, and build. Teachers and librarians keep civilization going.",
   ref:[
    {h:"Mission", p:"Make sure no skill or fact dies with one person. Teach every child to read and calculate, train adults for the work that is needed, and keep a copy of the knowledge in many places."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Skills census: who knows what. Pair experts with apprentices. Start copying the most vital references."],
      ["First year","Open a school: reading, writing, and arithmetic for children, plus short trade courses for adults. Build an offline library."],
      ["Years 2 to 5","Hand-printed or hand-copied textbooks, laboratories, a calendar, standard weights and measures, and written records."],
      ["Long term","Higher education by apprenticeship and teaching texts, research, and a large archive."]
    ]},
    {h:"Core knowledge", list:[
      "Knowledge is spread across many people, so no single person holds it all. Find the experts, write down what they know, and pair each with a learner.",
      "Teach by doing. Participatory methods, such as in Helping Health Workers Learn (Hesperian), work for adults and children.",
      "Literacy comes first. A reader can learn anything that is written down.",
      "Paper lasts if kept cool, dry, and dark. Copy the most important texts by hand if you must.",
      "Keep offline libraries: Wikipedia and other collections on the Kiwix reader, Project Gutenberg books, and manuals saved from the Internet Archive.",
      "Use the scientific method: ask a question, test it, record the results, and share them."
    ]},
    {h:"Skills to train now", list:[
      "Lesson planning, literacy and math instruction, and teaching adults.",
      "Library and archive handling, and how to scan and copy documents.",
      "Setting up an offline server and keeping backups (RF.7)."
    ]},
    {h:"Bring and keep ready", list:[
      "Paper, pencils, pens, and notebooks.",
      "Textbooks and reference books in print, especially for math, science, reading, and trades.",
      "A drive loaded with your library, an e-reader, and a solar charger."
    ]},
    {h:"Reference library", list:[
      "Kiwix library of offline collections.",
      "Project Gutenberg, the Internet Archive, and the Long Now Foundation's Manual for Civilization book list.",
      "Helping Health Workers Learn (Hesperian), for teaching methods.",
      "The Knowledge by Lewis Dartnell."
    ]},
    {h:"Works with", p:"RF.1 health training, RF.7 offline servers, RF.10 culture and illustrated teaching, RF.11 records."}
   ],
   cards:[
    ["Why take a skills census?","Knowledge is spread across many people, and you must know who has what."],
    ["What comes first in education?","Literacy."],
    ["What is the best way to teach adults a trade?","Show it, then let them do it, with feedback."],
    ["How do you keep paper from decaying?","Keep it cool, dry, and dark."],
    ["What can the Kiwix reader hold?","Wikipedia and many other collections for offline use."],
    ["What is Project Gutenberg?","A free library of public-domain books."],
    ["What is the Long Now Manual for Civilization?","A planned library of about 3,500 books chosen to sustain or rebuild civilization."],
    ["Why pair each expert with an apprentice?","So the skill survives if the expert is lost."],
    ["What are the steps of the scientific method?","Ask a question, test it, record results, and share them."],
    ["Why use participatory teaching?","People learn and remember more when they take part."]
   ]},

 { id:"rf10", code:"RF.10", title:"Arts, Music & Culture", quals:"Musicians, artists, writers, designers, illustrators, photographers, actors, craftspeople",
   blurb:"Keep morale, memory, and identity alive. The arts also carry knowledge: a clear drawing teaches faster than a page of words.",
   ref:[
    {h:"Mission", p:"A community that only survives is fragile. Music, stories, art, and shared celebrations keep people together, give them hope, and carry knowledge from one generation to the next."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Gather people for music, storytelling, and shared meals. Keep a daily routine. Write down who people are and where they came from."],
      ["First year","Teach and perform. Repair instruments. Make maps, signs, and clear illustrated instructions for the other fields. Record oral histories."],
      ["Years 2 to 5","Make paper, ink, and pigments. Print or copy books. Run festivals and a school of the arts. Build a craft economy."],
      ["Long term","Preserve languages, music, and literature. Create new work that reflects the new community."]
    ]},
    {h:"Core knowledge", list:[
      "Illustrations make instructions clear for people who read slowly or speak another language. Good health manuals rely on drawings.",
      "Music is memory. Songs help people remember lists, steps, and history, and they hold a group together.",
      "Keep instruments playable: spare strings, reeds, pads, and a small repair kit.",
      "Maps, signs, and labels are design work, and they save lives when they are clear.",
      "Write down stories and songs. What is not recorded is lost when the person who knows it dies.",
      "Make time for rest and celebration. Morale is a real resource."
    ]},
    {h:"Skills to train now", list:[
      "Teaching your art to others, and group performance.",
      "Technical illustration, lettering, mapmaking, and bookbinding.",
      "Instrument repair, printmaking, and sheet music copying."
    ]},
    {h:"Bring and keep ready", list:[
      "Your instrument, spare strings or reeds, and a repair kit.",
      "Sketchbooks, pencils, charcoal, pens, and ink, plus printed sheet music or lyrics you need.",
      "A way to record: a camera or recorder with batteries, and paper notebooks as a backup."
    ]},
    {h:"Reference library", list:[
      "Hesperian health guides, as models of clear illustrated teaching.",
      "Project Gutenberg and the Internet Archive for public-domain books, music, and art.",
      "Your own collection of sheet music, poems, and stories, copied on paper."
    ]},
    {h:"Works with", p:"RF.9 teaching and libraries, RF.1 mental health and morale, RF.4 building design, RF.11 community life."}
   ],
   cards:[
    ["Why do illustrations matter in instruction?","They teach people who read slowly or speak another language."],
    ["Why does music help a community?","It holds the group together and helps people remember."],
    ["Why record oral histories?","What is not recorded is lost when the person who knows it dies."],
    ["What should every musician keep for their instrument?","Spare strings or reeds and a small repair kit."],
    ["Why are clear maps and signs important?","They prevent mistakes and save lives."],
    ["Why make time for rest and celebration?","Morale is a real resource."],
    ["How can artists help other fields?","With clear illustrations, maps, signs, and teaching materials."],
    ["What do you use for a backup of recordings?","Paper notebooks and copies."]
   ]},

 { id:"rf11", code:"RF.11", title:"Leadership, Law & Logistics", quals:"Managers, administrators, lawyers, accountants, supply and logistics staff, emergency managers, community leaders",
   blurb:"Organize people, supplies, and fair rules so every other field can do its work. Use the same tools emergency managers use today.",
   ref:[
    {h:"Mission", p:"Turn a crowd into a working community: a clear chain of command, honest records, fair distribution, simple fair rules, and trade with neighbors. RHODES ISLAND works lawfully, with civil authority where it exists, and only as a backup plan."},
    {h:"Priorities by phase", cols:["When","Focus"], rows:[
      ["First 30 days","Roll call and a registry of people and skills. Set up a command structure. Count all supplies. Ration fairly and in the open. Keep a log of every decision."],
      ["First year","Divide work among the fields. Set simple written rules and a fair way to settle disputes. Make contact and trade with neighboring groups."],
      ["Years 2 to 5","Standard weights and measures, a common currency or barter standard, taxes or shared contributions, schools, and courts."],
      ["Long term","Lasting institutions: law, records, public works, and fair government."]
    ]},
    {h:"Core knowledge", list:[
      "The Incident Command System (ICS) has five functions: command, operations, planning, logistics, and finance and administration.",
      "Keep one supervisor to about 3 to 7 people, with 5 the best.",
      "Humanitarian principles: humanity, impartiality, neutrality, and independence. The Sphere Handbook includes a charter, protection principles, and core standards.",
      "Use first in, first out, and first expired, first out for food and medicine, and track expiry dates.",
      "Keep inventory in writing. If it is not written down, it will be lost or disputed.",
      "Fair rules, applied the same to everyone, hold a community together. Give people a way to be heard and to appeal.",
      "Report with SITREP (SG.3) and give clear orders (SG.7)."
    ]},
    {h:"Skills to train now", list:[
      "FEMA Incident Command System and NIMS courses (IS-100 and IS-700) and Community Emergency Response Team training.",
      "Inventory and supply management, bookkeeping, and simple contracts.",
      "Conflict resolution and mediation, and leading meetings."
    ]},
    {h:"Bring and keep ready", list:[
      "Notebooks, ledgers, pencils, and a clipboard with forms for rosters, inventory, and a daily log.",
      "A printed copy of the local laws and any contracts you rely on.",
      "A small clock or watch, and a map of your area."
    ]},
    {h:"Reference library", list:[
      "FEMA courses and CERT materials.",
      "The Sphere Handbook.",
      "Your own state emergency plans, and the RHODES ISLAND notes in this app."
    ]},
    {h:"Works with", p:"Every field. RF.1 to RF.10 each need fair rations, records, and clear decisions."}
   ],
   cards:[
    ["What are the five ICS functions?","Command, operations, planning, logistics, and finance and administration."],
    ["What is the best span of control?","About 5, and between 3 and 7 people."],
    ["What are the four humanitarian principles?","Humanity, impartiality, neutrality, and independence."],
    ["What does FIFO mean for supplies?","First in, first out."],
    ["What does FEFO mean?","First expired, first out."],
    ["Why keep a written inventory?","Unwritten supplies get lost or disputed."],
    ["Why ration openly and fairly?","It builds trust and stops fights over supplies."],
    ["Which free FEMA courses teach incident command?","IS-100 and IS-700."],
    ["Why have a way to appeal a decision?","People accept fair rules when they can be heard."],
    ["What does RHODES ISLAND say about civil authority?","It works lawfully, with civil authority where it exists, as a backup plan only."]
   ]}
];
const RFDECKS = RFIELDS.map(f => ({ id:f.id, code:f.code, title:f.title, quals:f.quals, blurb:f.blurb, ref:f.ref, cards:f.cards }));

/* ---- generators for RF decks ---- */
const numfmt = n => n.toLocaleString("en-US");
const mkw = (right, cands, fmt) => uniq(cands.map(fmt), fmt(right), 3);
GEN.rf2 = [
  () => { const p = rnd(4, 60) * 10, r = p * 15; return { q:`${numfmt(p)} people need water at the Sphere planning minimum. How many liters per day?`, a:numfmt(r) + " liters", w:mkw(r, [p * 20, p * 10, p * 7.5, p * 5, r + p], v => numfmt(v) + " liters") }; },
  () => { const p = rnd(5, 40) * 10 + rnd(1, 9), r = Math.ceil(p / 20); return { q:`How many toilets do you need for ${p} people at 20 people per toilet?`, a:String(r), w:uniq([Math.ceil(p / 10), Math.ceil(p / 50), r + 1, r + 2, Math.max(1, r - 1)].map(String), String(r), 3) }; },
  () => { const p = rnd(4, 40) * 100, r = Math.ceil(p / 500); return { q:`How many hand pumps for ${numfmt(p)} people at about 500 people per pump?`, a:String(r), w:uniq([Math.ceil(p / 250), Math.ceil(p / 100), r + 1, r + 2, Math.max(1, r - 1)].map(String), String(r), 3) }; },
  () => { const p = rnd(5, 80) * 10, r = p * 250 / 1000; return { q:`${p} people need soap at about 250 grams per person per month. How many kilograms per month?`, a:r + " kg", w:mkw(r, [r * 2, r / 2, r + 10, r * 10, r + 5], v => v + " kg") }; }
];
GEN.rf3 = [
  () => { const n = pick([10, 20]), s = rnd(2, n - 1); const r = s / n * 100; return { q:`${s} of ${n} seeds sprouted. What is the germination rate?`, a:r + " percent", w:mkw(r, [r + 10, r - 10, r + 20, 100 - r, r / 2], v => v + " percent") }; },
  () => { const p = rnd(3, 60) * 10, r = p * 2100; return { q:`${p} people need about 2,100 kilocalories each per day. How many kilocalories per day in total?`, a:numfmt(r), w:mkw(r, [p * 2000, p * 2500, p * 1500, r + 10000, r / 2], numfmt) }; }
];
GEN.rf4 = [
  () => { const p = rnd(4, 80), r = p * 3.5; return { q:`How much covered space for ${p} people at 3.5 square meters each?`, a:r + " square meters", w:mkw(r, [p * 4.5, p * 3, p * 2, p * 5, r + 10], v => v + " square meters") }; },
  () => { const f = pick([4, 5, 6, 8, 10]); const right = f >= 5 ? "Yes. Shore it or slope the sides first." : "Not by that rule alone, but check the soil and keep tools out of the trench."; return { q:`A trench is ${f} feet deep. Does the 5-foot rule apply?`, a:right, w:["Yes. Shore it or slope the sides first.","Not by that rule alone, but check the soil and keep tools out of the trench.","No. Only trenches over 20 feet need protection.","Only if it is raining."].filter(x => x !== right).slice(0, 3) }; }
];
GEN.rf6 = [
  () => { const V = pick([12, 24, 48, 120]), I = rnd(1, 20), r = V * I; return { q:`A ${V} V device draws ${I} A. How many watts is that?`, a:r + " W", w:mkw(r, [V + I, r / 2, r * 2, V * I + 10, Math.round(r / 10)], v => v + " W") }; },
  () => { const V = pick([12, 24, 120]), n = rnd(2, 12), P = V * n, r = n; return { q:`A ${P} W load runs on ${V} V. How many amps does it draw?`, a:r + " A", w:mkw(r, [r + 2, r * 2, r + 5, r * 3, Math.max(1, r - 1)], v => v + " A") }; },
  () => { const W = pick([10, 20, 40, 60, 100]), h = rnd(2, 12), r = W * h; return { q:`A ${W} W light runs ${h} hours. How many watt-hours?`, a:r + " Wh", w:mkw(r, [W + h, r * 2, r / 2, r + 100, r - 20], v => v + " Wh") }; },
  () => { const V = pick([12, 24]), Ah = pick([50, 100, 200]), L = pick([20, 30, 40, 60]); const Wh = V * Ah, r = Wh / L; const fm = v => (Math.round(v * 10) / 10) + " hours"; return { q:`A ${V} V, ${Ah} Ah battery runs a ${L} W load. About how many hours?`, a:fm(r), w:uniq([r * 2, r / 2, Ah / L, r + 10, r * 3].map(fm), fm(r), 3) }; }
];
GEN.rf7 = [
  () => { const f = pick([3.6, 7.1, 14.2, 21.3, 28.4]); const r = Math.round(468 / f * 10) / 10; const fm = v => (Math.round(v * 10) / 10) + " feet"; return { q:`About how long is a half-wave dipole for ${f} MHz?`, a:fm(r), w:uniq([r * 2, r / 2, 234 / f, 300 / f, r + 20].map(fm), fm(r), 3) }; },
  () => { const f = pick([50, 100, 146, 150, 300, 440]); const r = Math.round(300 / f * 100) / 100; const fm = v => (Math.round(v * 100) / 100) + " meters"; return { q:`About what is the wavelength of ${f} MHz?`, a:fm(r), w:uniq([r * 2, r / 2, f / 300, r + 1, r * 10].map(fm), fm(r), 3) }; }
];
/* ============ END RF ============ */

/* ============ CEF RAIDERS SITE ============ */
const CEF_ORG = [
  ["Fire team","4","The basic element. The same four-person team that trains under the N-9 movement and signal standards (SG.6)."],
  ["Element","8","Two fire teams under one element leader."],
  ["Team","Up to 14","Two elements plus the specialists below. Modeled on the Marine Raider team of 14."],
  ["Troop","4 teams","Four teams under a troop commander and a senior team chief."],
  ["Group","Several troops","Formed only as people become available. The CEF is small now and grows when the contingency is activated."]
];
const CEF_ROLES = [
  ["Team Leader","Plans the mission, makes decisions, and reports. Responsible for the team's lives and for the mission (NQ.L1, NQ.L2)."],
  ["Team Chief","The most experienced operator. Sets and enforces standards, trains the team, and advises the leader."],
  ["Element Leaders (2)","Each leads a fire team of 4 and keeps control of movement and sectors (NQ.M1, NQ.M3)."],
  ["Rescue Operators","The core of each element: security, movement, entry, and clearing with strict discrimination of targets (NQ.M2, NQ.T1)."],
  ["Breacher","Gets the team through doors, locks, and barriers quickly and safely, with the right tool and the right plan."],
  ["Overwatch Marksman","Watches from a position of advantage, gives early warning, and provides precision fire only on a positively identified threat (NQ.S.A)."],
  ["Medics (2)","Lead casualty care and extraction. Run MARCHE and prepare the 9-line (NQ.F7, SG.1, SG.4, RF.1)."],
  ["Communications","Keeps the PACE plan working and sends clear, short reports (NQ.R1, NQ.R2, RF.7)."],
  ["Reconnaissance and Intelligence","Plans routes, observes, keeps the observation log, and builds the picture of the area (NQ.N1, NQ.N2)."],
  ["Driver and Logistics","Moves people and supplies, keeps vehicles running, and tracks fuel, water, and ammunition (RF.5, RF.11)."],
  ["Attached Specialists","Drawn from all branches of RHODES ISLAND when the mission needs them: engineers, water, power, medicine, and communications (RF.1 to RF.7)."]
];
const CEF_STAGES = [
  ["Stage 1: Screening","Before assessment","Records, references, a medical clearance, and an interview. The candidate must already hold every N-9 qualification (NQ.S, NQ.F, NQ.P, NQ.N, NQ.M, NQ.R, NQ.L, NQ.T), including the HRT physical extras and NQ.S.A."],
  ["Stage 2: Assessment","About 4 weeks (CEF standard)","Week 1: physical and orientation (runs, rucks, swim, calisthenics). Week 2: land navigation and patrolling under load. Week 3: team events, casualty carries, and leadership in turns. Week 4: decision exercises, a tabletop plan, and an interview board (NQ.T2)."],
  ["Stage 3: Selection board","End of assessment","Cadre review every candidate's scores, peer reports, and conduct. Finishing assessment does not guarantee selection. The board picks people it will trust with lives."],
  ["Stage 4: Raider Course","16 weeks","Selected candidates enter the CEF Raider Course. They can be removed for safety, conduct, or failing a pass standard."]
];
const CEF_ATTR = [
  "Character: honest, humble, and reliable when no one is watching.",
  "Judgment: makes sound decisions when tired, hungry, and under pressure.",
  "Teamwork: helps others and puts the team first. Picks up the weakest link.",
  "Resilience: keeps going, and knows the difference between hard and unsafe.",
  "Learning: takes feedback, fixes mistakes, and does not repeat them.",
  "Physical fitness: meets the NQ.P1 and NQ.P2 standards, including the HRT extras."
];
const CEF_SAFE = [
  "Medical staff and a lifeguard are present for every physical and water event. A safety vehicle follows every run and ruck.",
  "Medical clearance before any event. Candidates are screened again after heat, cold, or injury.",
  "Everyone works in pairs. No one rucks, runs, or swims alone.",
  "Water, food, and rest are provided on a published schedule. Selection tests judgment and resilience, not cruelty. Hazing is never allowed.",
  "A candidate may stop at any time for safety. Cadre may stop any candidate at any time for safety.",
  "All force-on-force events use simulation or training weapons. Live fire happens only on a certified range with a range safety officer."
];
const CEF_PIPE = [
 { id:"cp1", code:"CP.1", title:"Basic Skills", when:"Weeks 1 to 3", goal:"Make every candidate safe, fit, and fluent in the fundamentals before any tactics.",
   lessons:[
    ["Patrolling and movement","Warning order, preparation, movement formations, and halts in the open (SG.6). Day and night navigation (SG.5)."],
    ["Tactical casualty care","Run MARCHE and a casualty scenario from care under fire through evacuation (SG.4, SG.1)."],
    ["Radio and reports","PACE, call format, MIST, SALUTE, SITREP, and the 9-line, from memory (SG.2, SG.3, CF.4)."],
    ["Fitness build","Three runs and two rucks a week, built up by no more than 10 percent. Pull-ups, push-ups, and water confidence (SG.10)."]
   ],
   exit:["Night land navigation course passed (NQ.N2).","Casualty scenario passed (NQ.F7).","Send reports from memory with no errors (NQ.R2).","Physical gates met (NQ.P1)."] },
 { id:"cp2", code:"CP.2", title:"Small Unit Tactics", when:"Weeks 4 to 7", goal:"Move and fight as one team, with discipline and clear communication.",
   lessons:[
    ["Fire team and element","Bounding and traveling overwatch, sectors, and spacing (NQ.M1). Practice until it is automatic."],
    ["Reaction to contact","Return fire or take cover, call 'contact', and break contact by pairs to a rally point with a head count (SG.6)."],
    ["Danger areas and halts","Post security, cross by pairs, and keep all-round observation."],
    ["Observation posts and security","Set up a post, assign sectors, hand over, and keep a log (CF.4, SG.12)."],
    ["Planning and rehearsal","Warning order, plan, order, back-brief, and rehearsal (CF.5, SG.7)."]
   ],
   exit:["Lead a fire team patrol with a graded order and AAR.","Movement and signals standard met (NQ.M1, NQ.M3).","Command under stress passed (NQ.L2)."] },
 { id:"cp3", code:"CP.3", title:"Rescue Operations", when:"Weeks 8 to 11", goal:"Rescue people safely: plan, contain, enter, treat, and hand over, with strict control of force.",
   lessons:[
    ["The rescue sequence","Intelligence and planning, contain the area, rescue, treat and evacuate, hand over (CF.3)."],
    ["Entry and clearing","Stack, entry, sectors, and holds, using simulation weapons only (NQ.M2). Safety and muzzle discipline first (SG.9)."],
    ["Target discrimination","No-shoot targets, positive identification, backstops, and use of force (NQ.T1, SG.8)."],
    ["Casualty extraction","Care under fire, drags and carries, loading a vehicle, and a 9-line for evacuation (SG.1, SG.4)."],
    ["Civilians and de-escalation","Speak to frightened or hostile people, control a crowd, and protect noncombatants (SG.8)."]
   ],
   exit:["Room entry and clearing passed (NQ.M2).","Use of force and tactical decision passed (NQ.T1, NQ.T2).","Graded rescue scenario with zero safety violations."] },
 { id:"cp4", code:"CP.4", title:"Reconnaissance & Security", when:"Weeks 12 to 14", goal:"See without being seen, secure what matters, and hand sites over cleanly.",
   lessons:[
    ["Reconnaissance","Route, area, and site reconnaissance. Observe, record, and report without being detected (CF.4)."],
    ["Checkpoints and convoys","Lane layout, searchers and cover team separate, escort spacing, and a plan for a breakdown or contact (SG.12)."],
    ["Area denial","Close an area to protect people from a hazard or from armed groups, with signs, barriers, and patrols."],
    ["Site seizure and handover","Take and hold a critical site such as a water plant, clinic, or power station, then hand it to civil authority (RF.2, RF.6, RF.11)."]
   ],
   exit:["A written reconnaissance report with sketches and a SALUTE report.","Set up a checkpoint and run it safely.","Plan a site seizure and handover."] },
 { id:"cp5", code:"CP.5", title:"Final Exercise", when:"Weeks 15 to 16", goal:"Prove the whole course in a multi-day scenario, with leadership rotated among candidates.",
   lessons:[
    ["Scenario","Plan, reconnoiter, rescue, secure a site, and evacuate casualties. Every candidate leads at least one phase."],
    ["After-action review","Everyone speaks. The focus is on actions, not people (SG.7)."],
    ["Graduation","Cadre and peer review, then the board confirms each Raider."]
   ],
   exit:["Lead a phase of the final exercise.","Zero safety violations.","Pass the final board."] }
];
const CFDECKS = [
 { id:"cf1", code:"CF.1", title:"Mission, Role & Rules of Action", quals:"All Raiders",
   blurb:"Why the CEF exists, what it does, and the rules that decide every use of force.",
   ref:[
    {h:"Mission", p:"CEF, the Contingency Expeditionary Force, is the specialized combative force of RHODES ISLAND. It is the primary action force when aggressive action is necessary to save lives."},
    {h:"Specialties", list:["Forward reconnaissance.","Security and protection.","Area denial.","Rapid seizure of territory, to protect people and critical sites, followed by handover to civil authority."]},
    {h:"Rules of action", list:[
      "Save life first. The point of force is to protect people.",
      "Identify the target. Never shoot at something you have not positively identified.",
      "Use the least force that will work, and stop when the threat stops.",
      "Protect noncombatants, and know what is behind your target.",
      "Treat every captured or surrendering person humanely, and give them medical care.",
      "Operate lawfully. Hand over to civil authority as soon as it can act.",
      "Report and review. Every action ends with an after-action review."
    ]},
    {h:"Before the contingency", p:"The CEF and N-9 are the only two units that exist and operate before the contingency is activated."}
   ],
   cards:[
    ["What does CEF stand for?","Contingency Expeditionary Force."],
    ["What is the CEF's role?","The primary action force when aggressive action is necessary to save lives."],
    ["What are the CEF's specialties?","Forward recon, security, protection, area denial, and rapid seizure of territory."],
    ["Which two units operate before the contingency?","The CEF and N-9."],
    ["What is the purpose of force in the CEF?","To protect and save lives."],
    ["Rule 1 of the rules of action?","Save life first."],
    ["Rule 2 of the rules of action?","Identify the target before you shoot."],
    ["Rule 3 of the rules of action?","Use the least force that will work, and stop when the threat stops."],
    ["Rule 4 of the rules of action?","Protect noncombatants and know what is behind your target."],
    ["Rule 5 of the rules of action?","Treat captured or surrendering people humanely and give them medical care."],
    ["Rule 6 of the rules of action?","Operate lawfully and hand over to civil authority when it can act."],
    ["Rule 7 of the rules of action?","Report and review every action."],
    ["What do you hand a seized site over to?","Civil authority, as soon as it can act."],
    ["What does the CEF emblem show?","The CABAL TACTICAL tower with the Raider skull, flanked by scimitars."]
   ]},
 { id:"cf2", code:"CF.2", title:"Team Structure & Roles", quals:"All Raiders",
   blurb:"How a Raider team is built, who does what, and how it scales.",
   ref:[
    {h:"Structure", cols:["Unit","Size","Notes"], rows:CEF_ORG},
    {h:"Roles", cols:["Role","Duties"], rows:CEF_ROLES},
    {h:"Reference: Marine Raider structure", p:"The Marine Raider Regiment has a headquarters company and three battalions. Each battalion has four companies, and each company has four teams of 14. A captain commands each team and a master sergeant is the team chief."}
   ],
   cards:[
    ["How many are in a CEF fire team?","4."],
    ["How many are in a CEF element?","8, two fire teams."],
    ["How many are in a full CEF team?","Up to 14."],
    ["How many teams are in a troop?","4."],
    ["How many people are in 3 full teams of 14?","42."],
    ["Who sets and enforces standards on the team?","The team chief."],
    ["Who leads each fire team?","An element leader."],
    ["Which role gets the team through doors and barriers?","The breacher."],
    ["Which role watches from a position of advantage?","The overwatch marksman."],
    ["Which two roles run casualty care and extraction?","The medics, two per team."],
    ["Who keeps the PACE plan working?","The communications operator."],
    ["Who plans routes and keeps the observation log?","Reconnaissance and intelligence."],
    ["Who tracks fuel, water, and ammunition?","Driver and logistics."],
    ["How many are in a Marine Raider team?","14."],
    ["Who commands a Marine Raider team?","A captain, with a master sergeant as team chief."]
   ]},
 { id:"cf3", code:"CF.3", title:"Rescue & Security Operations", quals:"NQ.M2, NQ.T1, NQ.T2",
   blurb:"The sequence for a rescue, and the rules for security, checkpoints, area denial, and site handover.",
   ref:[
    {h:"The rescue sequence", list:[
      "Plan: gather information about the people, the place, and the threat. Choose the safest option that works.",
      "Contain: close off the area so no one can leave or enter, and keep bystanders away.",
      "Rescue: move fast with a rehearsed plan, control the scene, and identify every person before force.",
      "Treat and evacuate: MARCHE, move to cover, and send the 9-line (SG.1, SG.4).",
      "Hand over: pass the people and the site to civil authority, with a report."
    ]},
    {h:"Priorities of life", p:"Hostages and victims first, then bystanders, then the team, then the subject (SG.8)."},
    {h:"Security tasks", list:[
      "Convoys: keep spacing, check radios, and have a plan for a breakdown or contact.",
      "Checkpoints: signs and lights, searchers separate from the cover team, and no one in the path of a vehicle (SG.12).",
      "Area denial: close an area to keep people out of danger, using signs, barriers, and patrols.",
      "Site seizure: take and hold a critical site, then hand it to civil authority."
    ]},
    {h:"Casualty extraction", list:[
      "Care under fire: return fire or take cover, stop massive bleeding, and move the casualty to cover.",
      "Move the casualty by drag or carry to a safe place, then reassess.",
      "Prepare the 9-line and the MIST report while treating (SG.1, SG.3)."
    ]}
   ],
   cards:[
    ["What are the five steps of the rescue sequence?","Plan, contain, rescue, treat and evacuate, hand over."],
    ["What does 'contain' mean in a rescue?","Close off the area so no one leaves or enters and bystanders stay away."],
    ["Who is protected first?","Hostages and victims."],
    ["What is the order of safety priorities?","Hostages and victims, bystanders, the team, then the subject."],
    ["What must happen before force is used?","Positive identification of the threat."],
    ["Why know what is behind your target?","A missed shot can hit someone else."],
    ["What do you do in care under fire?","Return fire or take cover, stop massive bleeding, and move the casualty to cover."],
    ["What do you prepare while treating a casualty?","The 9-line and the MIST report."],
    ["Who must not stand in a vehicle's path at a checkpoint?","Anyone."],
    ["Why separate searchers from the cover team?","So someone is always watching while others search."],
    ["What is area denial?","Closing an area to keep people out of danger."],
    ["Who gets a seized site after it is secured?","Civil authority."],
    ["What is the last step of the rescue sequence?","Hand over the people and the site, with a report."],
    ["What should every convoy have a plan for?","A breakdown or contact."]
   ]},
 { id:"cf4", code:"CF.4", title:"Reconnaissance & Reporting", quals:"NQ.N1, NQ.N2, NQ.R2",
   blurb:"How to see without being seen and report what you saw, not what you think.",
   ref:[
    {h:"Purpose", p:"Reconnaissance gets information. The mission is to come back with it, not to fight. Avoid contact unless the mission or safety requires it."},
    {h:"Types", list:["Route: is the road, bridge, or path passable and safe?","Area: what is in this area, and who is in it?","Site: what is the layout, the entrances, and the people at this place?"]},
    {h:"How to observe", list:[
      "Use cover and concealment. Do not skyline yourself on a ridge.",
      "Scan in sectors, from near to far, and then again.",
      "Watch for patterns: who comes and goes, when, and how many.",
      "Keep a log with times. Record what you saw, not what you think.",
      "Make a sketch with a north arrow and distances.",
      "Leave no trace and return the way you planned, or by your alternate."
    ]},
    {h:"Reporting", list:["Use SALUTE: Size, Activity, Location, Unit, Time, Equipment (SG.3).","Send 'negative' reports too. 'Nothing seen' is information.","Send reports on the radio schedule. Keep them short and use call signs (SG.2)."]}
   ],
   cards:[
    ["What is the purpose of reconnaissance?","To get information and bring it back."],
    ["Should recon try to fight?","No. Avoid contact unless the mission or safety requires it."],
    ["What are the three types of recon?","Route, area, and site."],
    ["What does SALUTE stand for?","Size, Activity, Location, Unit, Time, Equipment."],
    ["Why avoid skylining yourself?","You are easy to see against the sky."],
    ["How do you scan an area?","In sectors, from near to far, then again."],
    ["What goes in an observation log?","What you saw, with times, not what you think."],
    ["What do you add to every sketch?","A north arrow and distances."],
    ["What is a negative report?","A report that nothing was seen."],
    ["Why send negative reports?","'Nothing seen' is useful information."],
    ["Why watch for patterns?","They show who comes and goes, when, and how many."]
   ]},
 { id:"cf5", code:"CF.5", title:"Mission Planning & Orders", quals:"NQ.L1, NQ.L2",
   blurb:"Plan with METT-TC, give a clear order, and rehearse. A simple plan that everyone understands beats a clever one that no one does.",
   ref:[
    {h:"METT-TC", cols:["Letter","Question"], rows:[
      ["M","Mission: what must be done, and why?"],
      ["E","Enemy: who or what is the threat, and what can they do?"],
      ["T","Terrain and weather: how do the ground and weather affect us and them?"],
      ["T","Troops and support available: who and what do we have?"],
      ["T","Time available: how long do we have to plan and act?"],
      ["C","Civil considerations: who else is there, and how will they be affected?"]
    ]},
    {h:"Planning rules", list:[
      "Plan backward from the objective. Work out what must happen last, then what comes before it.",
      "Use no more than one third of the time to plan, and leave two thirds for the people under you to plan and rehearse.",
      "Know the intent two levels up, so you can act if the plan fails.",
      "Have a plan for what goes wrong: actions on contact, abort criteria, and the PACE plan (SG.2).",
      "Rehearse. A rehearsed plan survives contact better.",
      "Back-brief. Each person repeats their task."
    ]},
    {h:"The order", p:"Use the five paragraphs: Situation, Mission, Execution, Sustainment, and Command and signal (SG.7)."}
   ],
   cards:[
    ["What does METT-TC stand for?","Mission, Enemy, Terrain and weather, Troops and support, Time, Civil considerations."],
    ["What does the C in METT-TC stand for?","Civil considerations."],
    ["What are the five paragraphs of an order?","Situation, Mission, Execution, Sustainment, Command and signal."],
    ["What is reverse planning?","Plan backward from the objective."],
    ["What is the one-third, two-thirds rule?","Use one third of the time to plan and leave two thirds for the people under you."],
    ["Why know the intent two levels up?","So you can act if the plan fails."],
    ["What do you plan for besides success?","What goes wrong: contact, abort criteria, and communications failure."],
    ["Why rehearse?","A rehearsed plan survives contact better."],
    ["What is a back-brief?","Each person repeats their task and the plan to the leader."],
    ["What does an abort criterion do?","Says when to stop and withdraw."]
   ]},
 { id:"cf6", code:"CF.6", title:"Raider Heritage", quals:"All Raiders",
   blurb:"Where the name and the spirit come from. The CEF takes its name and emblem from the Marine Raiders.",
   ref:[
    {h:"The first Raiders", p:"The Marine Raiders of World War II were an elite amphibious light infantry force. The modern Marine Raiders are named in their honor."},
    {h:"The modern Marine Raiders", p:"The Marine Raider Regiment, part of Marine Forces Special Operations Command (MARSOC), has been active since 2006 and is based at Camp Lejeune, North Carolina and Camp Pendleton, California. On 6 August 2014 its units were officially given the Marine Raider name, in commemoration of the World War II Raiders."},
    {h:"Mottos", list:[
      "'Always Faithful, Always Forward' is listed as the Marine Raider Regiment's motto.",
      "'Spiritus Invictus', meaning an unconquerable spirit, is the motto MARSOC uses and the one Raiders are best known for."
    ]},
    {h:"Selection and training in the real force", p:"Marine Raider candidates pass a screening and an Assessment and Selection program, and then attend the roughly nine-month Marine Raider Course. Published lengths of Assessment and Selection have varied, so this site gives no exact figure. The CEF's own assessment and course are shorter and are built on N-9 qualifications."},
    {h:"The CEF emblem", p:"The CEF emblem is the CABAL TACTICAL tower bearing the signature skull from MARSOC, the Marine Raiders, usually flanked by scimitars and sometimes encircled by a wreath."}
   ],
   cards:[
    ["What were the World War II Marine Raiders?","An elite amphibious light infantry force."],
    ["When did Marine Raider units officially get the Raider name back?","6 August 2014."],
    ["Where is the Marine Raider Regiment based?","Camp Lejeune, North Carolina, and Camp Pendleton, California."],
    ["Which motto is listed for the Marine Raider Regiment?","Always Faithful, Always Forward."],
    ["What does 'Spiritus Invictus' mean?","An unconquerable spirit."],
    ["About how long is the Marine Raider Course?","About nine months."],
    ["What does the CEF emblem draw on?","The CABAL TACTICAL tower and the Marine Raider skull."],
    ["Which Marine command does the Raider Regiment belong to?","Marine Forces Special Operations Command (MARSOC)."],
    ["How many people are in a Marine Raider team?","14."],
    ["Who commands a Marine Raider team?","A captain, with a master sergeant as team chief."]
   ]}
];
GEN.cf2 = [
  () => { const t = rnd(2, 6), r = t * 14; return { q:`${t} full CEF teams of 14: how many people?`, a:String(r), w:uniq([r + 14, r - 14, t * 12, t * 4, r + 4].map(String), String(r), 3) }; },
  () => { const n = rnd(2, 12), r = n * 4; return { q:`${n} fire teams: how many people at 4 per team?`, a:String(r), w:uniq([n * 8, n * 3, n * 14, r + 4, r - 4].map(String), String(r), 3) }; },
  () => { const t = rnd(1, 4), r = t * 8; return { q:`${t} elements at 8 people each: how many in total?`, a:String(r), w:uniq([t * 4, t * 14, r + 8, t * 12, r - 8].map(String), String(r), 3) }; }
];
GEN.cf5 = [
  orderQ("METT-TC: which element is number", ["Mission","Enemy","Terrain and weather","Troops and support available","Time available","Civil considerations"]),
  orderQ("The five-paragraph order: which paragraph is", ["Situation","Mission","Execution","Sustainment","Command and signal"]),
  () => { const m = pick([30, 60, 90, 120, 180]); const r = m / 3, o = m - r; return { q:`You have ${m} minutes. By the one-third, two-thirds rule, how many minutes do your people get?`, a:o + " minutes", w:uniq([r, m / 2, o + 10, r + 10, m].map(v => v + " minutes"), o + " minutes", 3) }; }
];
GEN.cf3 = [ orderQ("The rescue sequence: which step is", ["Plan","Contain","Rescue","Treat and evacuate","Hand over"]) ];

const cefMissions = [
  ["Forward reconnaissance","Find out what is ahead before the force or the people arrive. See without being seen, and report (CF.4)."],
  ["Security and protection","Protect clinics, water points, convoys, and crowds from armed threats."],
  ["Rescue","Free hostages, extract casualties, and bring people out of danger (CF.3)."],
  ["Area denial","Close an area to keep people out of a hazard or armed groups out of a place that matters."],
  ["Rapid seizure","Take and hold critical sites such as a water plant, clinic, or power station, then hand them to civil authority."]
];
function cefHome(){
  const tasks = cefMissions.map(m => `<li class="lesson cut"><b>${esc(m[0])}</b>${lk(m[1])}</li>`).join("");
  return `
  <p class="eyebrow">// CABAL Tactical International</p>
  <h1>CEF <span class="tag">Raiders</span></h1>
  <p class="motto" style="font-size:1.25rem;letter-spacing:.18em">Contingency Expeditionary Force</p>
  ${rule}
  <article class="unit cut">
    <img src="img/cef.png" alt="CEF emblem: a tower bearing a skull, flanked by scimitars">
    <div>
      <p>CEF, the Contingency Expeditionary Force, serves as the specialized combative force for RHODES ISLAND, specializing in forward recon, security, protection, area denial, and rapid seizure of territory. The CEF is made up of the best of the best, and draws multidisciplinary personnel from all branches of RHODES ISLAND. The CEF, along with N-9, are the only two units that exist and operate prior to the activation of the contingency.</p>
    </div>
  </article>
  <p>The Raiders are the primary action force of RHODES ISLAND. When aggressive action is necessary in order to save lives, they are the ones who go. They are heavily inspired by the Marine Raiders, and they hold themselves to the same simple standard: an unconquerable spirit, and a team that is stronger than any one of its members.</p>
  <div class="sub">Sections</div>
  <div class="tiles">
    <a class="tile cut" href="#/cef/organization"><span class="idx">01</span><b>Organization &amp; Roles</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/cef/selection"><span class="idx">02</span><b>Selection &amp; Qualifications</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/cef/pipeline"><span class="idx">03</span><b>Raider Course</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
    <a class="tile cut" href="#/cef/study"><span class="idx">04</span><b>Study Guide</b><span class="go"><span>ACCESS</span><span>&#9654;</span></span></a>
  </div>
  <div style="margin-top:26px">${sech("Mission")}</div>
  <p>Save lives by decisive, disciplined action when nothing less will work, and then hand control back to civil authority as soon as it can act.</p>
  <ul class="lessons">${tasks}</ul>
  <div style="margin-top:26px">${sech("Rules of Action")}</div>
  <ul class="sq">
    <li><b>Save life first.</b> The point of force is to protect people.</li>
    <li><b>Identify before you shoot.</b> No positive identification, no shot.</li>
    <li><b>Least force that works.</b> Stop when the threat stops.</li>
    <li><b>Protect noncombatants,</b> and know what is behind your target.</li>
    <li><b>Treat captured people humanely</b> and give them medical care.</li>
    <li><b>Stay lawful.</b> Hand over to civil authority as soon as it can act.</li>
    <li><b>Report and review.</b> Every action ends with an after-action review.</li>
  </ul>
  <div style="margin-top:26px">${sech("Heritage")}</div>
  <p>The CEF emblem is the CABAL TACTICAL tower bearing the signature skull from the Marine Raiders, flanked by scimitars. The Raider name goes back to the Marine Raiders of World War II. Their modern successors are known by the motto <i>Spiritus Invictus</i>: an unconquerable spirit. Read more in <a class="linkcode" href="#/cef/study/cf6">CF.6</a>.</p>
  <p class="callout cut">RHODES ISLAND and the CEF work lawfully and only as a backup plan. The CEF is not a plot to overthrow, challenge, or terrorize any government or society.</p>
  <p class="xlink">Part of <a href="rhodes-island.html#/rhodes-island">RHODES ISLAND</a> &middot; Qualifications at <a href="index.html#/home">November-9</a></p>`;
}
function cefOrganization(){
  return `${crumbs([["CEF","#/cef"],["Organization & Roles"]])}
  <p class="eyebrow">// Structure</p>
  <h1>Organization &amp; Roles</h1>${rule}
  <p>A Raider team is built around a four-person fire team and scales with the people available. It is modeled on the Marine Raider team of 14, with a captain as team leader and a master sergeant as team chief.</p>
  <div class="sub">Structure</div>
  <div class="tblw"><table class="tbl"><thead><tr><th>Unit</th><th>Size</th><th>Notes</th></tr></thead><tbody>${CEF_ORG.map(r => `<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td><td>${lk(r[2])}</td></tr>`).join("")}</tbody></table></div>
  <div class="sub">Roles in a team of 14</div>
  <div class="tblw"><table class="tbl"><thead><tr><th>Role</th><th>Duties</th></tr></thead><tbody>${CEF_ROLES.map(r => `<tr><td>${esc(r[0])}</td><td>${lk(r[1])}</td></tr>`).join("")}</tbody></table></div>
  <div class="sub">Command and control</div>
  <ul class="sq">
    <li>Everyone knows who is in command and who takes over, in writing, before every mission.</li>
    <li>Everyone knows the leader's intent and the intent two levels up.</li>
    <li>${lk("The PACE plan is briefed and rehearsed (SG.2).")}</li>
    <li>Anyone, of any rank, can call stop for safety.</li>
  </ul>
  <p><a class="btn cut" href="#/cef/study/cf2">Study CF.2: Team Structure &amp; Roles &#9654;</a></p>`;
}
function cefSelection(){
  const stages = CEF_STAGES.map(s => `<li class="lesson cut"><b>${esc(s[0])} <span class="pwhen">${esc(s[1])}</span></b>${lk(s[2])}</li>`).join("");
  return `${crumbs([["CEF","#/cef"],["Selection & Qualifications"]])}
  <p class="eyebrow">// Standards</p>
  <h1>Selection &amp; Qualifications</h1>${rule}
  <p>The CEF takes the best of the best. Selection tests character, judgment, teamwork, and resilience, and it starts from the N-9 qualifications as the entry standard. It is modeled on the way the Marine Raiders assess candidates: a screening, an assessment of about four weeks, and then a training course.</p>
  <div class="sub">Entry requirement</div>
  <p class="callout cut">Hold every <a href="index.html#/qualification">N-9 qualification</a>: shooting (NQ.S1 to S4 and NQ.S.A), first aid (NQ.F1 to F7), physical (NQ.P1 and NQ.P2 with the HRT extras), navigation (NQ.N1, N2), movement (NQ.M1 to M3), radio (NQ.R1, R2), leadership (NQ.L1, L2), and judgment (NQ.T1, T2).</p>
  <div class="sub">Stages</div>
  <ul class="lessons">${stages}</ul>
  <div class="sub">What the board looks for</div>
  <ul class="sq">${CEF_ATTR.map(a => `<li>${lk(a)}</li>`).join("")}</ul>
  <div class="sub">Safety rules for selection</div>
  <ul class="sq">${CEF_SAFE.map(a => `<li>${esc(a)}</li>`).join("")}</ul>`;
}
function cefPipeline(){
  const phases = CEF_PIPE.map(p => `
    <details class="phase" id="${p.id}">
      <summary class="cut"><span class="code cut">${p.code}</span><span class="ptitle">${esc(p.title)}</span><span class="pwhen">${esc(p.when)}</span></summary>
      <div class="pbody">
        <p class="goal">${esc(p.goal)}</p>
        <ul class="lessons">${p.lessons.map(l => `<li class="lesson cut"><b>${esc(l[0])}</b>${lk(l[1])}</li>`).join("")}</ul>
        <div class="passbox cut"><h4>Pass standard</h4><ul class="sq">${p.exit.map(e => `<li>${lk(e)}</li>`).join("")}</ul></div>
      </div>
    </details>`).join("");
  return `${crumbs([["CEF","#/cef"],["Raider Course"]])}
  <p class="eyebrow">// 16 weeks</p>
  <h1>Raider Course</h1>${rule}
  <p>The Raider Course turns a selected candidate into a Raider. It runs in five phases over 16 weeks and builds on the N-9 qualifications. It is modeled on the Marine Raider training course, which starts with basic skills, then small unit tactics, and ends with a culminating exercise.</p>
  <p class="callout cut">All force-on-force training uses simulation or training weapons. Live fire happens only on a certified range with a range safety officer.</p>
  <div class="pipes">${phases}</div>`;
}
function cefStudyIndex(){
  const list = CFDECKS.map(d => `<a class="pipe cut" href="#/cef/study/${d.id}"><span class="code cut">${d.code}</span><span class="ptitle">${esc(d.title)}</span><span class="pwhen">${esc(d.quals)}</span></a>`).join("");
  return `${crumbs([["CEF","#/cef"],["Study Guide"]])}
  <p class="eyebrow">// Learn the material</p>
  <h1>Study Guide <span class="tag">CF</span></h1>${rule}
  <p>Each deck has a reference sheet, flashcards, and a quiz. For the N-9 skills the Raiders also need, such as the 9-line, radio, first aid, and navigation, use the <a href="index.html#/study">N-9 Study Guide</a>.</p>
  <div class="pipes">${list}</div>
  <div class="foot"><span>Flashcard progress is saved on this device only.</span><button class="linkbtn" id="sreset">Clear all progress</button></div>`;
}
function cefDeck(id){
  const d = CFDECKS.find(x => x.id === id);
  if (!d) return cefStudyIndex();
  return `${crumbs([["CEF","#/cef"],["Study Guide","#/cef/study"],[d.code]])}
  <p class="eyebrow">// ${esc(d.quals)}</p>
  <h1>${esc(d.title)} <span class="tag">${d.code}</span></h1>${rule}
  <p>${lk(d.blurb)}</p>
  <div class="segs" role="tablist"><button data-m="ref" class="on">Reference</button><button data-m="cards">Flashcards</button><button data-m="quiz">Quiz</button></div>
  <div id="sbody"></div>`;
}
/* ============ END CEF ============ */

function decks(){
  const cards = [];
  Object.values(QUALS).forEach(set => set.sections.forEach(sec => sec.drills.forEach(d =>
    cards.push([`${sec.code} ${d.n}${d.extra ? " (extra credit)" : ""}: what is the standard?`, (d.c ? d.c + " " : "") + d.t]))));
  return STUDY.map(d => EXTRA[d.id] ? Object.assign({}, d, { cards:d.cards.concat(EXTRA[d.id]) }) : d).concat(NEWDECKS).concat(RFDECKS).concat(CFDECKS).concat([{ id:"sgq", code:"SG.Q", title:"Qualification Standards", quals:"All qualifications",
    blurb:"Every drill in every qualification, as a question and its exact standard. Use the flashcards to learn the pass marks.",
    ref:[{ h:"All standards", cols:["Drill","Standard"], rows:cards }], cards }]);
}
function studyIndex(){
  const list = decks().filter(d => !d.id.startsWith("rf") && !d.id.startsWith("cf")).map(d => `<a class="pipe cut" href="#/study/${d.id}"><span class="code cut">${d.code}</span><span class="ptitle">${esc(d.title)}</span><span class="pwhen">${esc(d.quals)}</span></a>`).join("");
  return `${crumbs([["Home","#/home"],["Study Guide"]])}
  <p class="eyebrow">// Learn the material</p>
  <h1>Study Guide <span class="tag">SG</span></h1>${rule}
  <p>Each deck has a reference sheet, flashcards, and a quiz. Read the reference first, then use the flashcards until you know every card, then take the quiz. The reports, codes, and numbers that the qualifications ask for from memory are all here.</p>
  <div class="pipes">${list}</div>
  <div class="foot"><span>Flashcard progress is saved on this device only.</span><button class="linkbtn" id="sreset">Clear all progress</button></div>`;
}
function refHtml(d){
  return d.ref.map(sec => {
    let body = "";
    if (sec.rows) body = `<div class="tblw"><table class="tbl"><thead><tr>${sec.cols.map(c => `<th>${esc(c)}</th>`).join("")}</tr></thead><tbody>${sec.rows.map(r => `<tr>${r.map(c => `<td>${lk(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
    else if (sec.list) body = `<ul class="sq">${sec.list.map(x => `<li>${lk(x)}</li>`).join("")}</ul>`;
    else body = `<p>${lk(sec.p)}</p>`;
    return `<div class="sub">${esc(sec.h)}</div>${body}`;
  }).join("");
}
function studyDeck(id){
  const d = decks().find(x => x.id === id);
  if (!d) return studyIndex();
  const mc = GEN[d.id] || d.cards.filter(c => c[1].length <= 95).length >= 4;
  return `${crumbs([["Home","#/home"],["Study Guide","#/study"],[d.code]])}
  <p class="eyebrow">// Study // ${esc(d.quals)}</p>
  <h1>${esc(d.title)} <span class="tag">${d.code}</span></h1>${rule}
  <p>${lk(d.blurb)}</p>
  <div class="segs" role="tablist"><button data-m="ref" class="on">Reference</button><button data-m="cards">Flashcards</button>${mc ? '<button data-m="quiz">Quiz</button>' : ""}</div>
  <div id="sbody"></div>`;
}
function wireStudy(id){
  const d = decks().find(x => x.id === id), body = document.getElementById("sbody");
  if (!d || !body) return;
  const segs = app.querySelectorAll(".segs button");
  const mark = m => segs.forEach(b => b.classList.toggle("on", b.dataset.m === m));
  const known = () => (sprog[id] = sprog[id] || {});
  const base = d.cards.length;
  let extra = genSet(id, 10).map(g => [g.q, g.a]), all = d.cards.concat(extra), xk = {};
  const isK = i => i >= base ? xk[i] : known()[i];
  segs.forEach(b => b.addEventListener("click", () => { mark(b.dataset.m); ({ ref, cards, quiz })[b.dataset.m](); }));

  function ref(){ body.innerHTML = refHtml(d); }

  function cards(order, pos){
    const k = known();
    if (!order) { const unk = all.map((_, i) => i).filter(i => !isK(i)); order = shuffle(unk); pos = 0; }
    const n = all.length, nk = all.filter((_, i) => isK(i)).length;
    if (!order.length) {
      body.innerHTML = `<div class="callout cut"><b>All ${n} cards known.</b> Take the quiz, or start over.</div>
        <div class="btnrow"><button class="linkbtn" id="restart">Start over</button></div>`;
      body.querySelector("#restart").onclick = () => { sprog[id] = {}; saveS(); extra = genSet(id, 10).map(g => [g.q, g.a]); all = d.cards.concat(extra); xk = {}; cards(); };
      return;
    }
    const ci = order[pos];
    let flipped = false;
    body.innerHTML = `<div class="prog"><span>${nk} / ${n} known</span><div class="bar"><i style="width:${100 * nk / n}%"></i></div></div>
      <div class="fcard cut" id="fc" tabindex="0" role="button" aria-label="Show the answer"><span class="side" id="side">Question ${pos + 1} of ${order.length}</span><div class="fq">${lk(all[ci][0])}</div><div class="fa" id="fa" hidden>${lk(all[ci][1])}</div></div>
      <p class="hint" id="hint">Tap the card to see the answer.${extra.length ? " Includes " + extra.length + " fresh cards made up for this session." : ""}</p>
      <div class="btnrow" id="fb" hidden><button class="linkbtn" id="miss">Missed it</button><button class="linkbtn go" id="got">Got it</button></div>`;
    const flip = () => { if (flipped) return; flipped = true; body.querySelector("#fa").hidden = false; body.querySelector("#fb").hidden = false; body.querySelector("#hint").hidden = true; body.querySelector("#side").textContent = "Answer"; };
    body.querySelector("#fc").addEventListener("click", flip);
    body.querySelector("#fc").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
    const next = ok => {
      if (ci >= base) { if (ok) xk[ci] = 1; else delete xk[ci]; } else { if (ok) known()[ci] = 1; else delete known()[ci]; }
      saveS();
      let o = order.slice(), p = pos + 1;
      if (!ok) o.push(ci);
      if (p >= o.length) { cards(); return; }
      cards(o, p);
    };
    body.querySelector("#got").onclick = () => next(true);
    body.querySelector("#miss").onclick = () => next(false);
  }

  function quiz(){
    const pool = d.cards.filter(c => c[1].length <= 95);
    const gens = genSet(id, 10).map(g => ({ q:g.q, a:g.a, w:g.w }));
    const nGen = gens.length ? Math.min(5, gens.length) : 0;
    const stat = shuffle(pool).slice(0, 10 - nGen).map(c => ({ q:c[0], a:c[1], w:null }));
    const qs = shuffle(stat.concat(gens.slice(0, nGen)));
    let i = 0, score = 0; const missed = [];
    const ask = () => {
      if (i >= qs.length) {
        body.innerHTML = `<div class="callout cut"><b>Score: ${score} / ${qs.length}</b></div>
          ${missed.length ? `<div class="sub">Review these</div><ul class="sq">${missed.map(m => `<li><b>${lk(m[0])}</b> ${lk(m[1])}</li>`).join("")}</ul>` : '<p>Perfect. No cards to review.</p>'}
          <div class="btnrow"><button class="linkbtn" id="again">Try again</button></div>`;
        body.querySelector("#again").onclick = quiz;
        return;
      }
      const q = qs[i];
      const others = (q.w && q.w.length >= 3 ? q.w : shuffle([...new Set(pool.map(c => c[1]).filter(a => a !== q.a))])).slice(0, 3);
      const opts = shuffle([q.a, ...others]);
      body.innerHTML = `<div class="prog"><span>Question ${i + 1} of ${qs.length}</span><div class="bar"><i style="width:${100 * i / qs.length}%"></i></div></div>
        <p class="qq">${lk(q.q)}</p>
        <div class="opts">${opts.map((o, n) => `<button class="opt" data-n="${n}">${lk(o)}</button>`).join("")}</div>
        <div id="fbk"></div>`;
      body.querySelectorAll(".opt").forEach((b, n) => b.addEventListener("click", () => {
        body.querySelectorAll(".opt").forEach((x, m) => { x.disabled = true; if (opts[m] === q.a) x.classList.add("right"); });
        const ok = opts[n] === q.a;
        if (ok) score++; else { b.classList.add("wrong"); missed.push([q.q, q.a]); }
        body.querySelector("#fbk").innerHTML = `<p class="hint">${ok ? "Correct." : "Not quite. The right answer is highlighted."}</p><div class="btnrow"><button class="linkbtn go" id="nx">${i + 1 >= qs.length ? "See score" : "Next"}</button></div>`;
        body.querySelector("#nx").onclick = () => { i++; ask(); };
      }));
    };
    ask();
  }
  ref();
}
function wireStudyIndex(){
  const b = document.getElementById("sreset");
  if (b) b.onclick = () => { if (confirm("Clear all flashcard progress?")) { sprog = {}; saveS(); } };
}

function route(){
  const h = (location.hash || window.DEFAULT_ROUTE || "#/home").replace(/^#\/?/, "");
  const [page, anchor] = h.split("@");
  let html, site = "n9", qk = null, sk = null;
  if (page === "qualification") html = qualification();
  else if (page.startsWith("qualification/") && QUALS[page.split("/")[1]]) { qk = page.split("/")[1]; html = qualPage(qk); }
  else if (page === "field-guide") html = fieldGuide();
  else if (page === "study") html = studyIndex();
  else if (page.startsWith("study/")) { sk = page.split("/")[1]; html = studyDeck(sk); }
  else if (page === "rhodes-island") { html = rhodesHome(); site = "ri"; }
  else if (page === "rhodes-island/units") { html = rhodesUnits(); site = "ri"; }
  else if (page === "rhodes-island/preparation") { html = rhodesPrep(); site = "ri"; }
  else if (page === "rhodes-island/roadmap") { html = rhodesRoadmap(); site = "ri"; }
  else if (page === "rhodes-island/library") { html = rhodesLibrary(); site = "ri"; }
  else if (page === "rhodes-island/resources") { html = rhodesResources(); site = "ri"; }
  else if (page.startsWith("rhodes-island/field/")) { sk = page.split("/")[2]; html = fieldPage(sk); site = "ri"; }
  else if (page === "cef") { html = cefHome(); site = "cef"; }
  else if (page === "cef/organization") { html = cefOrganization(); site = "cef"; }
  else if (page === "cef/selection") { html = cefSelection(); site = "cef"; }
  else if (page === "cef/pipeline") { html = cefPipeline(); site = "cef"; }
  else if (page === "cef/study") { html = cefStudyIndex(); site = "cef"; }
  else if (page.startsWith("cef/study/")) { sk = page.split("/")[2]; html = cefDeck(sk); site = "cef"; }
  else html = home();
  const own = SITEKEY();
  if (site !== own) { location.replace(window.DEFAULT_ROUTE); return; }
  setSite(site);
  app.innerHTML = html;
  window.scrollTo(0, 0);
  if (qk) wireQual(qk, anchor);
  if (page === "field-guide") wireFG(anchor);
  if (sk) wireStudy(sk);
  if (page === "study" || page === "cef/study") wireStudyIndex();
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
