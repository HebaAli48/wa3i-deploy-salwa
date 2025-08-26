import React, { useState } from "react";
import Ellipse from "../assets/images/Ellipse.png";
import image from "../assets/images/couple.png";
import image2 from "../assets/images/working.png";
import LatestNewsPopUp from "../components/LatestNewsPopUp";
import EllipseHeader from "./../components/EllipseHeader";
import ActivityArchive from "../components/UI/ActivityArchive";
import ActivityMainContent from "../components/UI/ActivityMainContent";
import ActivityLayOut from "../components/UI/ActivityLayOut";

const Competitions = () => {
  const archivedActivities = [
    {
      image: image2,
    },
    {
      image: image2,
    },
    {
      image: image2,
    },
  ];
  return (
    <ActivityLayOut
      headerTitle="المسابقات"
      describtion={
        <>
          لوريم ايبسوم دولار سيت يلس أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت
          دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت
          انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي
          يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أريري دولار إن
          ريبريهينديرأيت فوليوبتاتي فيلايت أيسسي كايلليوم دولار أيو فيجايت نيولا
          باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بت نيولا
          باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوا . يوت انيم أد مينيم
          فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس
          أيا كوممودساينت أوككايكات كيوبايداتات نون بروايدينت ,سيونت ان كيولبا
          كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم. نون بت نيولا
          باراياتيور. أيكسسيبتيور ساينت أوككايكات كيوبايداتات نون بروايدينت
          ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي ايست لابوريوم.
        </>
      }
      image={image}
      title=" أرشيف المسابقات"
      archivedActivities={archivedActivities}
    />
  );
};

export default Competitions;
