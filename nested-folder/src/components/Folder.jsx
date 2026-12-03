import React, { useState } from 'react'
// import explorer from '../data/folderData';

function Folder({handleInsertNode,explorerData}) {
  // console.log(explorerData);
  const[expand,setExpand]=useState(false);
  const[showInput,setShowInput]=useState({
    visible:false,
    isFolder:false
  });

  const handleNewFolder=(e,isFolder)=>{
    e.stopPropagation();
    setExpand(true);
    setShowInput({
      visible:true,
      isFolder
    })
  };

  const onAddFolder=(e)=>{
    if(e.keyCode==13 && e.target.value){
      console.log(explorerData);
      
      handleInsertNode(explorerData.id,e.target.value,showInput.isFolder)
      setShowInput({...showInput,visible:false});
    }
  }

  if(explorerData.isFolder)
  {
    console.log(explorerData);
    
  return (
    <div style={{marginTop:5}}>
      <div className='folder' onClick={()=>setExpand(!expand)}>
        <span>
        📁{explorerData.name}
        </span>
        <div>
          <button onClick={(e)=>handleNewFolder(e,true)}>Folder +</button>
          <button onClick={(e)=>handleNewFolder(e,false)}>File +</button>
        </div>
      </div>

      <div style={{display:expand?"block":"none",paddingLeft:25}}>
        {
          showInput.visible && (
            <div className='inputContainer'>
              <span>{showInput.isFolder?"📁":"📄"}</span>
              <input 
              type='text'
              onKeyDown={onAddFolder}
              onBlur={()=>setShowInput({...showInput,visible:false})}
              className='inputContainer__input'
              autoFocus></input>
            </div>
          )
        }
        {explorerData.items.map((item,index)=>{
          return (
            <Folder handleInsertNode={handleInsertNode} explorerData={item} key={item.id}/>
          )
        })}
      </div>
    </div>
  );
}
else{
  return (
    <span className='file'>📄{explorerData.name}</span>
  )
}
}

export default Folder