





const pacific=new Intl.DateTimeFormat('en-US',{timeZone:'America/Los_Angeles',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});

export function sfWeatherLook(code            ,seen        ,preview             ,now=Date.now())     {
  if(preview)return preview==='fog'||preview==='rain'?preview:'clear';
  if(code===null||!seen||!/^\d{4}-\d\d-\d\dT\d\d:\d\d/.test(seen))return 'clear';
  const parts=Object.fromEntries(pacific.formatToParts(now).map(p=>[p.type,Number(p.value)]));
  const wall=Date.UTC(parts.year,parts.month-1,parts.day,parts.hour,parts.minute), sample=Date.parse(seen.slice(0,16)+'Z');
  if(!(wall-sample>=-20*60_000&&wall-sample<=90*60_000))return 'clear';
  if(code===45||code===48)return 'fog';
  if([51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,97,99].includes(code))return 'rain';
  return 'clear';
}

/** Distance haze inside the rendered miniature; never changes the map's existing edge. */
export function attachSfWeather(scene      ,camera     ,controls                 ) {
  const weather={value:0}, near={value:0}, far={value:1}, color={value:{x:.74,y:.79,z:.80}};
  const done=new WeakSet     ();
  scene.traverse(object=>{
    for(const mat of Array.isArray(object.material)?object.material:object.material?[object.material]:[]){
      if(done.has(mat)||mat.fog!==true||!(mat.isMeshLambertMaterial||mat.isMeshStandardMaterial||mat.isMeshBasicMaterial))continue;
      done.add(mat);
      const original=mat.onBeforeCompile, key=mat.customProgramCacheKey();
      mat.onBeforeCompile=function(shader,renderer){
        original.call(this,shader,renderer);
        if(!shader.vertexShader.includes('#include <project_vertex>')||!shader.fragmentShader.includes('#include <fog_fragment>'))return;
        Object.assign(shader.uniforms,{sfWxStrength:weather,sfWxNear:near,sfWxFar:far,sfWxColor:color});
        shader.vertexShader='varying float vSfWxDepth;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\nvSfWxDepth = -mvPosition.z;');
        shader.fragmentShader='varying float vSfWxDepth;\nuniform float sfWxStrength;\nuniform float sfWxNear;\nuniform float sfWxFar;\nuniform vec3 sfWxColor;\n'+shader.fragmentShader.replace('#include <fog_fragment>',
          '#include <fog_fragment>\n#ifdef USE_FOG\nif (sfWxStrength > 0.001) {\n  float sfWxBlend = sfWxStrength * smoothstep(sfWxNear, sfWxFar, vSfWxDepth) * (1.0 - fogFactor);\n  gl_FragColor.rgb = mix(gl_FragColor.rgb, sfWxColor, sfWxBlend);\n}\n#endif');
      };
      mat.customProgramCacheKey=()=>key+'-sf-weather-1';mat.needsUpdate=true;
    }
  });
  let active    ='clear';
  return (sky    ,scenic        ,night       )=>{
    const next=scenic?sky:'clear',changed=active!==next;
    if(changed){active=next;document.body.dataset.sfWeather=next;}
    if(next!=='fog'){weather.value=0;return changed;}
    const dist=camera.position.distanceTo(controls.target);
    const span=Math.max(.65,Math.min(15,(camera.right-camera.left)/camera.zoom));
    const lo=Math.max(.01,dist-span*.22),hi=dist+span*.57;
    const moved=Math.abs(near.value-lo)+Math.abs(far.value-hi)>.0001;
    near.value=lo;far.value=hi;weather.value=.58;
    Object.assign(color.value,night>.55?{x:.34,y:.40,z:.48}:{x:.74,y:.79,z:.80});
    return changed||moved;
  };
}
