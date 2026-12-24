// Tests of other screens start past the weight screen, with no weight entered. Weight buttons still open it. The app itself has no such switch.
const skip=()=>{const show=HTMLDialogElement.prototype.showModal;HTMLDialogElement.prototype.showModal=function(){if(this.id!=='gate'||this.classList.contains('edit'))return show.call(this)}}
module.exports=b=>{const make=b.newContext.bind(b);b.newContext=async o=>{const c=await make(o);await c.addInitScript(skip);return c};b.newPage=async o=>(await b.newContext(o)).newPage();return b}
