// The shared pieces every page uses (owner's decision, 27 Dec 2026). Presentation only: they carry words, they never decide them.
// Amber = caution. Blue = Learn. Red = act now. Teal = a calculated result or monitoring. Grey = references.
// Each one also has a word or a sign, so nothing depends on colour alone. The colours are named once, at the end of app.css.
const ui=(()=>{
 const svg=(d,c)=>'<svg class="'+c+'" viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'
 const sign=svg('<path d="M12 3 2 21h20zM12 10v5M12 18v.01"/>','uiSign'),book=svg('<path d="M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14"/>','uiBook'),page=svg('<path d="M6 3h9l4 4v14H6zM9 11h7M9 15h7"/>','uiPage')
 const act=(js,label,cls='',extra='')=>'<button type="button" class="'+cls+'" onclick="'+js+'"'+extra+'>'+label+'</button>'
 return {sign,book,page,act,
  // [title, text] pairs in one amber box, headed "Caution".
  caution:(rows,after='')=>'<div class="uiCaution" role="note"><span class="uiTag">'+sign+'Caution</span>'+rows.map(([a,b,x=''])=>'<div class="uiRow"><p><b>'+a+'</b>'+b+'</p>'+x+'</div>').join('')+after+'</div>',
  // The one way into a lesson. big = the moving card, for teaching pages only.
  learn:(i,title,big)=>big?'<button type="button" class="uiLearnBig" data-learn="'+i+'"><span class="srcCpg">'+shell33.cpg+'</span><span><small>Learn</small><b>'+title+'</b></span><i aria-hidden="true"></i></button>':'<button type="button" class="uiLearn" data-learn="'+i+'">'+book+'<span><b>Learn:</b> '+title+'</span><i aria-hidden="true"></i></button>',
  refs:(id,text,small)=>'<button type="button" class="uiRefs'+(small?' small':'')+'" data-src="'+id+'" aria-haspopup="dialog">'+page+'<span><b>'+(small?'Reference':'Clinical references')+'</b><small>'+text+'</small></span><i aria-hidden="true"></i></button>'}
})()
