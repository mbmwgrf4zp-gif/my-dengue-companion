const book='./cpg-2026.pdf'
const bedside=[
['Shock persists despite fluids','Bleeding, leakage and mixed shock','Algorithm 4, p. xvii · Recommendation 8, p. 53','Escalate persistent shock now. Reassess airway, breathing and circulation while the team reviews the cause.',[
['Check the response','Compare perfusion, pulse pressure, mental state, urine and lactate before and after the last intervention. Look at the vasoactive dose alongside MAP.'],
['Look for bleeding','If HCT fell and circulation remains unstable, suspect significant occult bleeding. Activate the local bleeding pathway and arrange urgent senior assessment for transfusion.'],
['Reconsider the mechanism','Use haemodynamic assessment and bedside ultrasound where available. Review ongoing leakage, sepsis, myocardial dysfunction, arrhythmia and tamponade. More than one may be present.']],7,6],
['Should I give more fluid?','Need, response and tolerance','Table 14, pp. 49–53 · Recommendation 8','Check what followed the last intervention. A rise in stroke volume alone does not establish a need for more fluid.',[
['Need','Compare capillary refill, skin temperature, mentation, pulse pressure, lactate and urine with earlier findings. Has vasoactive support increased?'],
['Response','If suitable, compare flow before and during a passive leg raise. Interpret PPV and SVV cautiously with spontaneous effort, arrhythmia, low tidal volume, low compliance or RV dysfunction.'],
['Tolerance','Check oxygen requirement, work of breathing, venous congestion and lung ultrasound. If oxygen needs are rising despite a better flow measurement, reassess the risk of further fluid with a senior.']],5,1],
['HCT is changing','Interpret it alongside perfusion','Algorithms 2–4, pp. xv–xvii · p. 53 · §9.4.2','Mark the sample times against fluids and blood products on the ICU chart. Review the clinical response at those times.',[
['Falling HCT, worse perfusion','Escalate for possible concealed bleeding now. Recheck haemodynamics, review bleeding sites, Hb and coagulation, and follow the local major bleeding pathway.'],
['Falling HCT, better perfusion','Review haemodilution and possible reabsorption. Check whether IV fluids are still required.'],
['Rising or stable HCT, worse perfusion','Reassess leakage, circulating volume and other causes of shock. Concurrent haemoconcentration can obscure blood loss.']],10,2],
['Urine output is falling','Collection, perfusion and renal risk','Table 14, p. 49 · §9.5.3','Check the amount, interval and weight used. A missed collection is different from measured zero output.',[
['Verify the measurement','Check drainage, catheter patency, timing, diuretic use and renal replacement therapy.'],
['Look beyond urine','Compare creatinine, acid–base status, potassium, peripheral perfusion and the fluid balance. Review congestion before considering more fluid.'],
['Escalate deterioration','Urgently review persistent oliguria with instability, acidosis or overload. A low urine rate alone cannot determine the next fluid regimen.']],6,3],
['Oxygen requirements are rising','Ventilation, congestion and cardiac causes','Fluid tolerance, pp. 52–53 · Cardiac complications, pp. 61–62','Escalate acute respiratory deterioration immediately. Assess the patient, airway, breathing and equipment first.',[
['If ventilated','Review ventilator settings, tube and circuit. Compare peak and plateau pressures at comparable flow, tidal volume and PEEP.'],
['Check tolerance','Review cumulative intake, current infusions, pulmonary oedema, effusions and lung ultrasound. Pleural fluid can coexist with circulating volume depletion.'],
['Consider the heart','If deterioration seems disproportionate, review ECG, cardiac function and pericardium with appropriate senior support.']],2,6],
['Fever returns or persists','Secondary infection and HLH','Haemophagocytic lymphohistiocytosis, pp. 62–63','Look at the fever curve after defervescence and review organ dysfunction. Evaluate sepsis and HLH in parallel if clinically suspected.',[
['Review available results','Check serial blood counts, ferritin, triglycerides, fibrinogen, AST and evidence of organ enlargement. Check when each sample was drawn.'],
['Use HScore selectively','Use comparable results from one assessment. Leave untested items unknown. Avoid mixing peak results from different days.'],
['Escalate early','Seek senior and haematology input for deterioration or persistent suspicion. Incomplete criteria cannot exclude evolving HLH.']],11,4],
['Is the patient recovering?','Review ongoing infusions and overload','§4.2.3 · §9.2 · §13, p. 84','Confirm recovery clinically. The time since defervescence or a 48-hour clock alone cannot establish it.',[
['Compare the trajectory','Look for improvement in well-being, appetite, circulation and urine output. Review HCT, platelet trend and organ function.'],
['Review every infusion','As reabsorption begins, review whether to reduce or stop IV fluids. Include ongoing drug carriers and check for respiratory deterioration.'],
['Before stepping down','Check unresolved organ dysfunction, ongoing support and the monitoring plan with the receiving team. Hospital discharge has separate criteria.']],7,5]]
const namesQuick=['Perfusion and signs','Fluid volume','HCT change','Urine output','HLH screen','Discharge','ABG and ventilator','Blood products']
