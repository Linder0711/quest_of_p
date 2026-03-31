// === Imports ===
//village
import home from './base/home.js';
import npc_screen from './base/npc_screen.js';
import shop_cart from './base/shop_cart.js';
//forest
import forest1 from './forest/forest1.js';
import forest2 from './forest/forest2.js';
import forest3 from './forest/forest3.js';
import forest4 from './forest/forest4.js';
import forest5 from './forest/forest5.js';
import forest6 from './forest/forest6.js';
//Icefields
import lv1if1 from './icefields/lv1if1.js';
import lv1if2 from './icefields/lv1if2.js';
import fallproc from './icefields/fallproc.js';
import lv2if from './icefields/lv2if.js';
import rollab from './icefields/rollab.js';
import lv3ifclimb from './icefields/lv3ifclimb.js';
import ifboss from './icefields/ifboss.js';
import lv3if from './icefields/lv3if.js';
import lv3walljump from './icefields/lv3walljump.js';
import lightpu from './icefields/lightpu.js';
//Chasm
import chasmdown from './chasm/climbdown.js';
import chasmboss from './chasm/chasmboss.js';
import sloppedsurface from './chasm/sloppedsurface.js';
import chasmclimb1 from './chasm/chasmclimb1.js';
import chasmclimb2 from './chasm/chasmclimb2.js';
//Castle F1
import castleenterance from './castle/castleenterance.js';
import f1castle1 from './castle/f1castle1.js';
import f1castle2 from './castle/f1castle2.js';
import f1castle3 from './castle/f1castle3.js';
import f1castle4 from './castle/f1castle4.js';
//Castle B1
import b1castle1 from './castle/b1castle1.js';
import b1castle2 from './castle/b1castle2.js';
import b1castle3 from './castle/b1castle3.js';
import b1castle4 from './castle/b1castle4.js';
import b1castle5 from './castle/b1castle5.js';
//Castle B2
import b2castle1 from './castle/b2castle1.js';
import b2castle2 from './castle/b2castle2.js';
import b2castle3 from './castle/b2castle3.js';
//Castle B3
import b3boss from './castle/b3boss.js';
//Castle B4
import b4castle from './castle/b4castle.js';
import b4secretroom1 from './castle/b4secretroom1.js';
import heatproc2pu from './castle/heatproc2pu.js';
import b4secretroom2 from './castle/b4secretroom2.js';
//Castle F2
import f2castle1 from './castle/f2castle1.js';
import f2castle2 from './castle/f2castle2.js';
import f2castle3 from './castle/f2castle3.js';
import f2castle4 from './castle/f2castle4.js';
//Castle F3
import f3castle1 from './castle/f3castle1.js';
import f3castle2 from './castle/f3castle2.js';
import castleboss1 from './castle/castleboss1.js';
import heatproc1 from './castle/heatproc1.js';
//Castle roof
import heatproc3pu from './castle/heatproc3pu.js';
import roofnarrative from './castle/roofnarrative.js';
import roofstory from './castle/roofstory.js';
import castleroofboss from './castle/castleroofboss.js';
//Castle staircase
import staircase1 from './castle/staircase1.js';
import staircase2 from './castle/staircase2.js';
import staircase3 from './castle/staircase3.js';
import walljumpreq from './castle/walljumpreq.js';
//lake
import lakeenterance from './lake/lakeenterance.js';
import lakesurface from './lake/lakesurface.js';
import lakeexit from './lake/lakeexit.js';
import lakecombat from './lake/lakecombat.js';
import lakeboss from './lake/lakeboss.js';
import climbpu from './lake/climbpu.js';
import light2plat1 from './lake/light2plat1.js';
import light2plat2 from './lake/light2plat2.js';
import light2combat from './lake/light2combat.js';
import lakemaze from './lake/lakemaze.js';
import optionalboss from './lake/optionalboss.js';
import rewardlake from './lake/rewardlake.js';
//volcano
import volcenterance from './volcano/volcenterance.js';
import lv1heat from './volcano/lv1heat.js';
import lv1heatboss from './volcano/lv1heatboss.js';
import fallproc2 from './volcano/fallproc2.js';
import lv2heat from './volcano/lv2heat.js';
import lv2heatboss from './volcano/lv2heatboss.js';
import light2pu from './volcano/light2pu.js';
import lv3heatboss1 from './volcano/lv3heatboss1.js';
import lv3heatboss2 from './volcano/lv3heatboss2.js';
import lv3heatboss3 from './volcano/lv3heatboss3.js';
import fastrunpu from './volcano/fastrunpu.js';
//fields
import fieldsgate from './fields/fieldsgate.js';
import fields1 from './fields/fields1.js';
import fields2 from './fields/fields2.js';
import fields3 from './fields/fields3.js';
import fields4 from './fields/fields4.js';
import fields5 from './fields/fields5.js';
import fieldcave1 from './fields/fieldcave1.js';
import fieldcave2 from './fields/fieldcave2.js';
import fieldcave3 from './fields/fieldcave3.js';
import fieldcave4 from './fields/fieldcave4.js';
import fieldcave5 from './fields/fieldcave5.js';
//caves
import caves1 from './caves/caves1.js';
import leftplatformcave from './caves/leftplatformcave.js';
import teasercave from './caves/teasercave.js';
import returngoodiecave from './caves/returngoodiecave.js';
import lowplatformcave from './caves/lowplatformcave.js';
import platcombatcave from './caves/platcombatcave.js';
import verydarkcave from './caves/verydarkcave.js';
import villagercave from './caves/villagercave.js';
import rightplatformcave from './caves/rightplatformcave.js';
import firstlargedropcave from './caves/firstlargedropcave.js';
import secondlargedropcave from './caves/secondlargedropcave.js';
//deeper caves
import verticleplatdc1 from './deepcaves/verticleplatdc1.js';
import verticleplatdc2 from './deepcaves/verticleplatdc2.js';
import combatdc from './deepcaves/combatdc.js';
import bossdc from './deepcaves/bossdc.js';
import highjumppu from './deepcaves/highjumppu.js';
import verticleplatdc3 from './deepcaves/verticleplatdc3.js';
import iceprocdc from './deepcaves/iceprocdc.js';
import extrahealthdc from './deepcaves/extrahealthdc.js';
import instantdeath from './deepcaves/instantdeath.js';
//Dimly lit caves
import verticleplatdlc1 from './dimcave/verticleplat1dlc.js';
import verticleplatdlc2 from './dimcave/verticleplat2dlc.js';
import verticleplatdlc3 from './dimcave/verticleplat3dlc.js';
import boss1dlc from './dimcave/boss1dlc.js';
import combatdlc from './dimcave/combatdlc.js';
import boss2dlc from './dimcave/boss2dlc.js';
import verticleplatdlc4 from './dimcave/verticleplat4dlc.js';
import verticleplatdlc5 from './dimcave/verticleplat5dlc.js';
import healthdlc from './dimcave/healthdlc.js';
import procswim from './dimcave/procswim.js';
import shootupdlc from './dimcave/shootupdlc.js';
//Tunnels
import tunnelenterance from './tunnels/tunnelentrance.js';
import tunnel1 from './tunnels/tunnel1.js';
import tunnel2 from './tunnels/tunnel2.js';
import tunnel3 from './tunnels/tunnel3.js';
import tunnel4 from './tunnels/tunnel4.js';
import tunnel5 from './tunnels/tunnel5.js';
import tunnel6 from './tunnels/tunnel6.js';
import tunnel7 from './tunnels/tunnel7.js';
import tunnelcombat from './tunnels/tunnelcombat.js';
import tunnelboss from './tunnels/tunnelboss.js';
import walljumppu from './tunnels/walljumppu.js';
import fastrunreq from './tunnels/fastrunreq.js';
//Underground City
import ucplat1 from './undergroundcity/ucplat1.js';
import ucplat2 from './undergroundcity/ucplat2.js';
import ucplat3 from './undergroundcity/ucplat3.js';
import uccombat from './undergroundcity/uccombat.js';
import ucbossprep1 from './undergroundcity/ucbossprep1.js';
import ucbossprep2 from './undergroundcity/ucbossprep2.js';
import ucbossprep3 from './undergroundcity/ucbossprep3.js';
import ucbossprep4 from './undergroundcity/ucbossprep4.js';
import ucboss1 from './undergroundcity/ucboss1.js';
import ucboss2 from './undergroundcity/ucboss2.js';
import ucboss3 from './undergroundcity/ucboss3.js';
import ucboss4 from './undergroundcity/ucboss4.js';
import uclargedrop1 from './undergroundcity/uclargedrop1.js';
import uclargedrop2 from './undergroundcity/uclargedrop2.js';
import spaceproc from './undergroundcity/spaceproc.js';
//the void
import thevoid from './thevoid/thevoid.js';

// === Config ===
const config = {
  type: Phaser.AUTO,
  width: 1200,
  height: 500,
  backgroundColor: '#222',
  parent: 'quest_of_p',
  physics: {
    default: 'arcade',
    arcade: { gravity: { y: 600 }, debug: false }
  },
  scene: [
    //Village
    home,npc_screen,shop_cart,
    //forest
    forest1,forest2,forest3,forest4,forest5,forest6,
    //icefields
    lv1if1,lv1if2,fallproc,lv2if,rollab,lv3ifclimb,ifboss,lv3if,lv3walljump,lightpu,
    //Chasm
    chasmdown,chasmboss,sloppedsurface,chasmclimb1,chasmclimb2,
    //Castle, this is a big one
    //1st floor
    castleenterance,f1castle1,f1castle2,f1castle3,f1castle4,
    //B1
    b1castle1,b1castle2,b1castle3,b1castle4,b1castle5,
    //B2
    b2castle1,b2castle2,b2castle3,
    //B3
    b3boss,
    //B4
    b4castle,b4secretroom1,b4secretroom2,heatproc2pu,
    //F2
    f2castle1,f2castle2,f2castle3,f2castle4,
    //F3
    f3castle1,f3castle2,castleboss1,heatproc1,
    //Roof
    heatproc3pu,roofnarrative,roofstory,castleroofboss,
    //staircase
    staircase1,staircase2,staircase3,walljumpreq,
    //Lake
    lakeenterance,lakesurface,lakeexit,lakecombat,lakeboss,climbpu,light2plat1,light2plat2,light2combat,lakemaze,optionalboss,rewardlake,
    //Volcano
    volcenterance,lv1heat,lv1heatboss,fallproc2,lv2heat,lv2heatboss,light2pu,lv3heatboss1,lv3heatboss2,lv3heatboss3,fastrunpu,
    //fields
    fieldsgate,fields1,fields2,fields3,fields4,fields5,fieldcave1,fieldcave2,fieldcave3,fieldcave4,fieldcave5,
    //caves
    caves1,leftplatformcave,teasercave,returngoodiecave,lowplatformcave,platcombatcave,verydarkcave,villagercave,rightplatformcave,firstlargedropcave,secondlargedropcave,
    //Deeper Caves
    verticleplatdc1,verticleplatdc2,combatdc,bossdc,highjumppu,verticleplatdc3,iceprocdc,extrahealthdc,instantdeath,
    //Dimly lit Caves
    verticleplatdlc1,verticleplatdlc2,verticleplatdlc3,boss1dlc,combatdlc,boss2dlc,verticleplatdlc4,verticleplatdlc5,healthdlc,procswim,shootupdlc,
    //Tunnels
    tunnelenterance,tunnel1,tunnel2,tunnel3,tunnel4,tunnel5,tunnel6,tunnel7,tunnelcombat,tunnelboss,walljumppu,fastrunreq,
    //Underground City
    ucplat1,ucplat2,ucplat3,uccombat,ucbossprep1,ucbossprep2,ucbossprep3,ucbossprep4,ucboss1,ucboss2,ucboss3,ucboss4,uclargedrop1,uclargedrop2,spaceproc,
    //the void
    thevoid
    //DONE!!!! I'm so happy!
]
};
// === Boot ===
const game = new Phaser.Game(config);
