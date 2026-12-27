const {app,BrowserWindow}=require('electron');
const path=require('path');
function open(){
  const win=new BrowserWindow({width:1200,height:800,minWidth:380,minHeight:600,autoHideMenuBar:true});
  win.loadFile(path.join(__dirname,'..','www','index.html'));
}
app.whenReady().then(open);
app.on('window-all-closed',()=>app.quit());
