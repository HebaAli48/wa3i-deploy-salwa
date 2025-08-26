import React from "react";

import RectangleImage from "./../RectangleImage";

import image from "../../assets/images/teen.png";
import portraitParents from "../../assets/images/portraitParents.png";
import mobile from "../../assets/images/mobile.svg";
import SocialMediaAddiction from "../../assets/images/Social Media Addiction.svg";
import network from "../../assets/images/network.png";
import resources from "../../assets/images/resources.svg";
import supportServices from "../../assets/images/support services.svg";
import otherRisks from "../../assets/images/other risks.svg";
import protectionSkills from "../../assets/images/protection skills.svg";
import { WomenThemeColor } from "../../utils/Colors";

import TargetGroupSafetySec1 from "../UI/targetGroupsComponents/TargetGroupSafetySec1";
import DotCarousel from "./../UI/DotCarousel";
import IconTitleCard from "./../IconTitleCard";
import ImageWithHalfOverlay from "./../UI/ImageWithHalfOverlay";
import IconTextCard from "./../IconTextCard";
const WomenSafetySec1 = () => {
  const items = [
    { image: protectionSkills, text: "مهارات الحمايه " },
    { image: otherRisks, text: "أهم الأخطار" },
    { image: network, text: "الاشراف الابوي" },
    { image: resources, text: "المصادر" },
    { image: resources, text: "المصادر" },
    { image: supportServices, text: "الدعم والمساندة" },
  ];
  const CarouselItems = [
    <RectangleImage
      image={portraitParents}
      color={WomenThemeColor}
      text="لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود 
        تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس 
        نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو 
        كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت 
        أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات 
        كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي 
        ايست لابوريوم."
      title="لوريم ايبسوم "
    />,
    <RectangleImage
      image={portraitParents}
      color={WomenThemeColor}
      text="لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود 
                  تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس 
                  نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو 
                  كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت 
                  أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات 
                  كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي 
                  ايست لابوريوم."
      title="لوريم ايبسوم "
    />,
    <RectangleImage
      image={portraitParents}
      color={WomenThemeColor}
      text="لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود 
                تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس 
                نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو 
                كونسيكيوات . ديواس أيوتي أريري دولار إن ريبريهينديرأيت فوليوبتاتي فيلايت 
                أيسسي كايلليوم دولار أيو فيجايت نيولا باراياتيور. أيكسسيبتيور ساينت أوككايكات 
                كيوبايداتات نون بروايدينت ,سيونت ان كيولبا كيو أوفيسيا ديسيريونتموليت انيم أيدي 
                ايست لابوريوم."
      title="لوريم ايبسوم "
    />,
  ];
  const ImageWithHalfOverlayItems = [
    {
      title: " ندوة عن الحماية من المخاطر علي الانترنت",
      text: "لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أري (Clipping group)",
      image: image,
      navigateTo: "/supportservice",
    },
    {
      title: " ندوة عن الحماية من المخاطر علي الانترنت",
      text: "لوريم ايبسوم دولار سيت أميت سيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمبور أنكايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستريد أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أري (Clipping group)",
      image: image,
      navigateTo: "/supportservice",
    },
  ];
  return (
    // <TargetGroupSafetySec1
    //   items={items}
    //   CarouselItems={CarouselItems}
    //   ImageWithHalfOverlayItems={ImageWithHalfOverlayItems}
    //   IconTextCardItems={IconTextCardItems}
    //   color={WomenThemeColor}
    //   target="women"
    //   image={image}
    //   mobile={mobile}
    //   shadow="drop-shadow-[0_5px_5px_rgba(198,48,48,0.301)]"
    // />
    <div className=" grid grid-cols-1 lg:grid-cols-2 lg:gap-x-16 gap-y-10 mt-16">
      {/* 1st row */}
      <div className=" col-span-2 grid grid-cols-1 xl:grid-cols-2 lg:gap-x-16 gap-y-10">
        {/* Carousel URS */}
        <div className="grid grid-cols-1 m-auto ">
          <DotCarousel
            width="w-full lg:w-[70%] xl:w-full  "
            showDots={true}
            numberOfItems={1}
            items={CarouselItems}
            color={`bg-[${WomenThemeColor}] outline outline-2 outline-women`}
          />
        </div>
        {/* Safety Ways ULS */}
        <div className=" grid grid-cols-1  xs:grid-cols-2  md:grid-cols-3 gap-x-10 gap-y-5  xl:gap-y-0 mx-auto">
          {items.map((item, index) => (
            <IconTitleCard
              key={index}
              image={item.image}
              shadow="drop-shadow-[0_5px_5px_rgba(198,48,48,0.301)]"
              text={item.text}
              color={WomenThemeColor}
            />
          ))}
        </div>
      </div>
      {/* 2nd row */}

      <div className="col-span-2 grid grid-cols-1 xl:grid-cols-2 lg:gap-x-16 gap-y-10">
        {ImageWithHalfOverlayItems.map((item, index) => (
          <ImageWithHalfOverlay
            key={index}
            title={item.title}
            text={item.text}
            color={WomenThemeColor}
            imageUrl={item.image}
            navigateTo={item.navigateTo}
          />
        ))}
      </div>
    </div>
  );
};

export default WomenSafetySec1;
