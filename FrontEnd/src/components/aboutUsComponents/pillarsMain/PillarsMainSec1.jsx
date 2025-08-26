import React from "react";
import pillar1 from "../../../assets/images/pillar1.png";
import pillar2 from "../../../assets/images/pillar2.png";
import pillar3 from "../../../assets/images/pillar3.png";
import Badge from "../../../components/UI/Badge";

const PillarsMainSec1 = () => {
  const items = [
    {
      image: pillar1,
      link: "/pillarone",
      title: "التشبيك",
      describtion:
        " لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أرير",
      text: "            بناء الشراكات المحلية والدولية لتبادل الخبرات وتبني التجارب الناجحة. ",
    },

    {
      image: pillar2,
      link: "/pillartwo",
      title: "تدريب",
      describtion:
        " لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أرير",

      text: "            بناء قدرات المواطنين على استخدام مهارات المواطنة الرقمية من خلال خدمات تدريبية وتقديم الدعم الاستشارة عبر الانترنت بالتعاون مع مقدمي هذه الخدمات.",
    },

    {
      image: pillar3,
      link: "/pillarthree",
      title: "معرفة",
      describtion:
        " لوريم ايبسوم دولار سيت أميت ,كونسيكتيتور أدايبا يسكينج أليايت,سيت دو أيوسمود تيمب ايديديونتيوت لابوري ات دولار ماجنا أليكيوا . يوت انيم أد مينيم فينايم,كيواس نوستري أكسير سيتاشن يللأمكو لابورأس نيسي يت أليكيوب أكس أيا كوممودو كونسيكيوات . ديواس أيوتي أرير",
      text: "                        إتاحة المعرفة المتخصصة عن مفهوم المواطنة الرقمية ومحاورها الأساسية وتطبيقاتها والنماذج الناجحة و تمكين المواطنين من الوصول الي المعلومات واستخدامها بطريقة آمنة وفعالة والاستفادة من إمكانات الخدمات الحكومية الرقمية الجديدة والشعور بالثقة في البيئة الرقمية.",
    },
  ];
  return (
    <>
      {/* Pillar Sections */}
      <div className="flex  items-center justify-center gap-y-6  mb-20 lg:mt-10 ">
        <div className="flex lg:flex-row flex-col items-center gap lg:gap-14 lg:justify-center mb-20">
          {items.map((pillar, index) => (
            <Badge
              key={index}
              link={pillar.link}
              image={pillar.image}
              title={pillar.title}
              text={pillar.text}
            />
          ))}
        </div>
      </div>
    </>
  );
};

export default PillarsMainSec1;
