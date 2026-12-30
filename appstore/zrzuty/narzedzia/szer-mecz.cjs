// Captures of the match for the wide pictures (szerokie.cjs): mecz.cjs with the scenes of szer-plany.cjs.
//   OUT=zrzuty/szer SIZE=… DPR=… ./run.sh szer-mecz.cjs <plan> [name regexp]     (see szer-zrzuty.sh)
const f=require.resolve('./plany.cjs');require.cache[f]={id:f,filename:f,loaded:true,exports:require('./szer-plany.cjs')};require('./mecz.cjs')
