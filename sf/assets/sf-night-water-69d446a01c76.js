


// Short footprints from the already-lit city waterfront and bridge approaches.
const sites                             = [
  [[37.8052,-122.423],[37.8082,-122.412],.15,.46],
  [[37.8065,-122.410],[37.7996,-122.393],.23,.66],
  [[37.7996,-122.393],[37.789,-122.3859],.24,.82],
  [[37.789,-122.3859],[37.7795,-122.3833],.18,.42],
  [[37.7898,-122.385],[37.8074,-122.3714],.17,.72],
  [[37.8146,-122.3599],[37.8199,-122.341],.14,.52],
  [[37.8199,-122.341],[37.8238,-122.318],.13,.38],
  [[37.812,-122.4777],[37.825,-122.4788],.12,.62],
];

export function applyNightWater(water                     , project                              , night                 ) {
  const previous = water.onBeforeCompile;
  const cacheKey = water.customProgramCacheKey();
  const point = (ll    ) => { const [x,n] = project(ll); return 'vec2('+x.toFixed(4)+','+(-n).toFixed(4)+')'; };
  const pools = sites.map(([a,b,radius,gain]) => 'sfWaterPool(sea,'+point(a)+','+point(b)+','+radius+','+gain+')').join(',\n');
  const local = pools.split(',\n').reduce((a,b)=>a?'max('+a+','+b+')':b,'');
  water.onBeforeCompile = function(shader, renderer) {
    previous.call(this,shader,renderer);
    shader.uniforms.uSfWaterNight = night;
    shader.fragmentShader = `
      uniform float uSfWaterNight;
      float sfWaterPool(vec2 p, vec2 a, vec2 b, float w, float strength) {
        vec2 ray = b - a;
        float t = clamp(dot(p-a,ray)/dot(ray,ray),0.0,1.0);
        return (1.0-smoothstep(0.0,w,length(p-a-ray*t))) * strength;
      }
    ` + shader.fragmentShader.replace('#include <emissivemap_fragment>', `
      #include <emissivemap_fragment>
      if (uSfWaterNight > .001) {
        vec2 sea = vSfSurface.xz;
        float pool = ${local};
        // World-anchored soft flecks, with derivative-based filtering on distant water.
        float wave = dot(sea,vec2(42.,129.)) + 2.0*sin(sea.x*13.0)+1.2*sin(sea.y*22.0);
        float beat = sin(dot(sea,vec2(24.0,-19.0)) + 1.25*sin(sea.y*35.0)) * sin(sea.x*16.0 + sea.y*9.0);
        float ripple = smoothstep(.14,.99,sin(wave));
        float broken = smoothstep(-.24,.70,beat);
        float detail = 1.0 - smoothstep(.18,1.1,fwidth(wave));
        float reflectance = pool * mix(.12,.07 + .63*ripple*broken,detail);
        totalEmissiveRadiance += vec3(.100,.043,.017) * reflectance * uSfWaterNight;
      }
    `);
  };
  water.customProgramCacheKey = () => cacheKey + '-sf-night-water-v1';
}
