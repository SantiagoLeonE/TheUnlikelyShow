import React from "react";
import { Composition } from "remotion";
import { MelazaShort } from "./videos/melaza/Melaza";
import { TOTAL, FPS } from "./videos/melaza/story";
import { MolassesShort } from "./videos/molasses/Molasses";
import { TOTAL as TOTAL_EN } from "./videos/molasses/timeline";
import { SynodShort } from "./videos/synod/Synod";
import { TOTAL as TOTAL_002 } from "./videos/synod/story";
import { GimliShort } from "./videos/gimli/Gimli";
import { TOTAL as TOTAL_003 } from "./videos/gimli/story";
import { BaychimoShort } from "./videos/baychimo/Baychimo";
import { TOTAL as TOTAL_004 } from "./videos/baychimo/story";
import { TitanShort } from "./videos/titan/Titan";
import { TOTAL as TOTAL_005 } from "./videos/titan/story";
import { TitanCover } from "./videos/titan/TitanCover";
import { ZanzibarShort } from "./videos/zanzibar/Zanzibar";
import { TOTAL as TOTAL_006 } from "./videos/zanzibar/story";
import { ZanzibarCover } from "./videos/zanzibar/ZanzibarCover";
import { PigeonShort } from "./videos/pigeon/Pigeon";
import { TOTAL as TOTAL_007 } from "./videos/pigeon/story";
import { PigeonCover } from "./videos/pigeon/PigeonCover";
import { StarDustShort } from "./videos/stardust/StarDust";
import { TOTAL as TOTAL_008 } from "./videos/stardust/story";
import { StarDustCover } from "./videos/stardust/StarDustCover";
import { CastSheet } from "./videos/peigneur/CastSheet";
import { PeigneurShort } from "./videos/peigneur/Peigneur";
import { TOTAL as TOTAL_009 } from "./videos/peigneur/story";
import { PeigneurCover } from "./videos/peigneur/PeigneurCover";
import { CastSheet as PoonCast } from "./videos/poonlim/CastSheet";
import { PoonLimShort } from "./videos/poonlim/PoonLim";
import { TOTAL as TOTAL_010 } from "./videos/poonlim/story";
import { HalifaxShort } from "./videos/halifax/Halifax";
import { TOTAL as TOTAL_011 } from "./videos/halifax/timing";
import { HalifaxCover } from "./videos/halifax/HalifaxCover";
import { PoonLimCover } from "./videos/poonlim/PoonLimCover";
import { HodgesShort } from "./videos/hodges/Hodges";
import { HodgesCover } from "./videos/hodges/HodgesCover";
import { TOTAL as TOTAL_012 } from "./videos/hodges/timing";
import { TOTAL as TOTAL_013 } from "./videos/emu/timing";
import { EmuWarShort } from "./videos/emu/EmuWar";
import { EmuWarCover } from "./videos/emu/EmuWarCover";
import { TOTAL as TOTAL_014 } from "./videos/citicorp/timing";
import { CiticorpShort } from "./videos/citicorp/CiticorpShort";
import { CiticorpCover } from "./videos/citicorp/CiticorpCover";
import { TOTAL as TOTAL_015 } from "./videos/okene/timing";
import { OkeneShort } from "./videos/okene/OkeneShort";
import { OkeneCover } from "./videos/okene/OkeneCover";
// Registra cada short nuevo aqui, con su propio id.
export const Root: React.FC = () => (
  <>
    <Composition id="Melaza" component={MelazaShort} durationInFrames={TOTAL} fps={FPS} width={1080} height={1920} />
    <Composition id="Molasses" component={MolassesShort} durationInFrames={TOTAL_EN} fps={FPS} width={1080} height={1920} />
    <Composition id="Synod" component={SynodShort} durationInFrames={TOTAL_002} fps={FPS} width={1080} height={1920} />
    <Composition id="Baychimo" component={BaychimoShort} durationInFrames={TOTAL_004} fps={FPS} width={1080} height={1920} />
    <Composition id="Titan" component={TitanShort} durationInFrames={TOTAL_005} fps={FPS} width={1080} height={1920} />
    {/* cover stills (render with --scale=2 -> 2160x3840) */}
    <Composition id="TitanCover" component={TitanCover} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ shot: 5, frame: 392, text: { lines: [[{ t: "IT" }, { t: "SLIPPED.", c: "y" }]], y: 400 } }} />
    <Composition id="Zanzibar" component={ZanzibarShort} durationInFrames={TOTAL_006} fps={FPS} width={1080} height={1920} />
    <Composition id="ZanzibarCover" component={ZanzibarCover} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ shot: 11, frame: 830, text: { lines: [[{ t: "A WAR IN" }], [{ t: "38 MINUTES", c: "y" }]], y: 400 } }} />
    <Composition id="Pigeon" component={PigeonShort} durationInFrames={TOTAL_007} fps={FPS} width={1080} height={1920} />
    <Composition id="PigeonCover" component={PigeonCover} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ shot: 1, frame: 20, text: { lines: [[{ t: "THREE PIGEONS." }], [{ t: "ONE MISSILE.", c: "r" }]], y: 400 } }} />
    <Composition id="StarDust" component={StarDustShort} durationInFrames={TOTAL_008} fps={FPS} width={1080} height={1920} />
    <Composition id="StarDustCover" component={StarDustCover} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ shot: 15, frame: 1360, text: { lines: [[{ t: "ITS LAST WORD:" }], [{ t: "STENDEC?", c: "y" }]], y: 400 } }} />
    <Composition id="Peigneur" component={PeigneurShort} durationInFrames={TOTAL_009} fps={FPS} width={1080} height={1920} />
    <Composition id="PeigneurCover" component={PeigneurCover} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ shot: 1, frame: 20, text: { lines: [[{ t: "A WHOLE LAKE" }], [{ t: "DOWN THE" }, { t: "DRAIN", c: "r" }]], y: 400 } }} />
    <Composition id="PeigneurCast" component={CastSheet} durationInFrames={150} fps={FPS} width={1080} height={1920} />
    <Composition id="PoonLim" component={PoonLimShort} durationInFrames={TOTAL_010} fps={FPS} width={1080} height={1920} />
    <Composition id="PoonLimCover" component={PoonLimCover} durationInFrames={1} fps={FPS} width={1080} height={1920}
      defaultProps={{ shot: 1, frame: 20, text: { lines: [[{ t: "133 DAYS" }], [{ t: "ON A RAFT", c: "y" }]], y: 400 } }} />
    <Composition id="PoonLimCast" component={PoonCast} durationInFrames={150} fps={FPS} width={1080} height={1920} />
    <Composition id="Halifax" component={HalifaxShort} durationInFrames={TOTAL_011} fps={30} width={1080} height={1920} />
    <Composition id="HalifaxCover" component={HalifaxCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ variant: "A" }} />
    <Composition id="Hodges" component={HodgesShort} durationInFrames={TOTAL_012} fps={30} width={1080} height={1920} />
    <Composition id="HodgesCover" component={HodgesCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ variant: "A" }} />
    <Composition id="EmuWar" component={EmuWarShort} durationInFrames={TOTAL_013} fps={30} width={1080} height={1920} />
    <Composition id="EmuWarCover" component={EmuWarCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ variant: "A" }} />
    <Composition id="Citicorp" component={CiticorpShort} durationInFrames={TOTAL_014} fps={30} width={1080} height={1920} />
    <Composition id="CiticorpCover" component={CiticorpCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ variant: "A" }} />
    <Composition id="Okene" component={OkeneShort} durationInFrames={TOTAL_015} fps={30} width={1080} height={1920} />
    <Composition id="OkeneCover" component={OkeneCover} durationInFrames={1} fps={30} width={1080} height={1920} defaultProps={{ variant: "A" }} />
    <Composition id="Gimli" component={GimliShort} durationInFrames={TOTAL_003} fps={FPS} width={1080} height={1920} />
  </>
);
