// v71: Android runs on phones of every price. When the picture keeps coming late, the
// pitch is drawn with fewer dots, one step at a time and only between two situations.
// Where that changes nothing (a phone that saves its battery shows 30 pictures a second
// whatever is drawn) the full sharpness comes back and stays.
const steps71=[2,1.6,1.3]
export const pace71=(kept={})=>{
  let list=[]
  kept.step||=0
  return {
    ratio:()=>steps71[kept.step],
    // A pause is not a slow picture: the app was away or something was loading.
    seen(gap){if(!kept.fixed&&gap>0&&gap<200)list.push(gap)},
    // Has the sharpness changed since the last situation?
    settle(){
      if(kept.fixed||list.length<90)return false
      const middle=list.sort((a,b)=>a-b)[list.length>>1],before=kept.before
      list=[]
      kept.before=0
      if(before&&middle>before*.9){kept.step--;kept.fixed=true;return true}
      if(middle<=21||kept.step===steps71.length-1)return false
      kept.before=middle;kept.step++
      return true
    }
  }
}
