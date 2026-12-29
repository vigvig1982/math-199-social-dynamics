/* Make a fast-start, constant-rate MP4 with one silent AVC track. */
async function encodeFilm(draw,duration,fps,rate){
 const movie=[],samples=[],keys=[],frames=duration*fps;
 let avc,failed=null,prev=-1;
 const canvas=draw(0),width=canvas.width,height=canvas.height;
 const encoder=new VideoEncoder({
  output(chunk,meta){
   if(chunk.timestamp<=prev)failed=new Error('Out of order frames');
   prev=chunk.timestamp;
   if(meta.decoderConfig)avc=new Uint8Array(meta.decoderConfig.description);
   const buf=new Uint8Array(chunk.byteLength);chunk.copyTo(buf);
   if(chunk.type==='key')keys.push(samples.length+1);
   samples.push(buf.length);movie.push(buf)
  },
  error(e){failed=e}
 });
 const config={codec:'avc1.64002A',width,height,bitrate:rate,framerate:fps,hardwareAcceleration:'prefer-software',bitrateMode:'variable',latencyMode:'realtime',avc:{format:'avc'}};
 encoder.configure(config);
 for(let i=0;i<frames;i++){
  if(failed)throw failed;
  const v=new VideoFrame(draw(i/frames),{timestamp:Math.round(i*1e6/fps),duration:Math.round(1e6/fps)});
  encoder.encode(v,{keyFrame:i===0});v.close();
  if(encoder.encodeQueueSize>5)await new Promise(resolve=>encoder.addEventListener('dequeue',resolve,{once:true}));
 }
 await encoder.flush();encoder.close();
 console.log('frames',samples.length,'bytes',samples.reduce((a,b)=>a+b),'keyframes',keys);
 if(failed)throw failed;
 if(samples.length!==frames||!avc)throw Error('Lost video samples');
 const ascii=a=>new TextEncoder().encode(a),zero=n=>new Uint8Array(n),
 join=(...parts)=>{let a=zero(parts.reduce((n,b)=>n+b.length,0)),i=0;for(let b of parts){a.set(b,i);i+=b.length}return a},
 u32=(...ns)=>new Uint8Array(ns.flatMap(x=>[x>>>24,x>>>16,x>>>8,x])),
 u16=(...ns)=>new Uint8Array(ns.flatMap(x=>[x>>>8,x])),
 box=(kind,...parts)=>{let a=join(...parts);return join(u32(a.length+8),ascii(kind),a)},
 full=(kind,flags,...parts)=>box(kind,u32(flags),...parts),
 ftyp=box('ftyp',ascii('isom'),u32(512),ascii('isomiso2avc1mp41')),
 matrix=u32(65536,0,0,0,65536,0,0,0,0x40000000),
 mvhd=full('mvhd',0,u32(0,0,fps,frames,65536),u16(256),zero(10),matrix,zero(24),u32(2)),
 tkhd=full('tkhd',7,u32(0,0,1,0,frames),zero(16),matrix,u32(width*65536,height*65536)),
 mdhd=full('mdhd',0,u32(0,0,fps*1000,frames*1000),u16(0x55c4,0)),
 hdlr=full('hdlr',0,u32(0),ascii('vide'),zero(12),ascii('River\0')),
 vmhd=full('vmhd',1,zero(8)),
 dinf=box('dinf',full('dref',0,u32(1),full('url ',1))),
 avc1=box('avc1',zero(6),u16(1),zero(16),u16(width,height),u32(0x480000,0x480000,0),u16(1),zero(32),u16(24,65535),box('avcC',avc)),
 stsd=full('stsd',0,u32(1),avc1),stts=full('stts',0,u32(1,frames,1000)),stss=full('stss',0,u32(keys.length,...keys)),
 stsc=full('stsc',0,u32(1,1,frames,1)),stsz=full('stsz',0,u32(0,frames,...samples));
 function moov(offset){
  const stco=full('stco',0,u32(1,offset)),stbl=box('stbl',stsd,stts,stss,stsc,stsz,stco);
  return box('moov',mvhd,box('trak',tkhd,box('mdia',mdhd,hdlr,box('minf',vmhd,dinf,stbl))))
 }
 const mp4=new Blob([ftyp,moov(ftyp.length+moov(0).length+8),box('mdat',...movie)],{type:'video/mp4'});
 return new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(mp4)})
}
