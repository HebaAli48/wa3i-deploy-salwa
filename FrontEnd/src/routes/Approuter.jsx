import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Guidelines from "../pages/Guidelines";
import AwarenessTools from "../pages/AwarenessTools";
import TrainingCourses from "../pages/TrainingCourses";
import Research from "../pages/Research";
import SafetyGuides from "../pages/SafetyGuides";
import SupportService from "../pages/SupportService";
import Elderly from "../pages/Elderly";
import Parents from "../pages/Parents";
import Teachers from "../pages/Teachers";
import Women from "../pages/Women";
import Youth from "../pages/Youth";
import AboutUs from "../pages/AboutUs";
import PillarsMain from "../pages/PillarsMain";
import Activity from "../pages/Activity";
import Partners from "../pages/Partners";
import Outputs from "../pages/Outputs";
import RiskEldery from "../pages/RiskEldery";
// wa3itestfront
import RiskWomen from "../pages/RiskWomen";
import RiskParents from "../pages/RiskParents";
import RiskTeachers from "../pages/RiskTeachers";
import Competitions from "../pages/Competitions";
import Conferences from "../pages/Conferences";
import Workshops from "../pages/Workshops";
import Seminar from "../pages/Seminar";
import Webinars from "../pages/Webinars";
import Training from "../pages/Training";
import PillarOne from "../pages/PillarOne";
import PillarTwo from "../pages/PillarTwo";
import PillarThree from "../pages/PillarThree";
import Events from "../pages/Events";
import ContactUs from "../pages/ContactUs";
import RiskYouth from "../pages/RiskYouth";
import SkillElderly from "../pages/SkillEldery";
import SkillYouth from "../pages/SkillYouth";
import SkillWomen from "../pages/SkillWomen";
import SkillParents from "../pages/SkillParents";
import SkillTeachers from "../pages/SkillTeachers";
import SupportTeachers from "../pages/SupportTeachers";
import SupportElderly from "../pages/SupportEldery";
import SupportParents from "../pages/SupportParents";
import SupportWomen from "../pages/SupportWomen";
import SupportYouth from "../pages/SupportYouth";
import Skill from "../pages/Skill";
import Support from "../pages/Support";
import Risk from "../pages/Risk";
import AppLayout from "../components/layout/AppLayout";
import ImportantTopics from "../pages/ImportantTopics";
// import KnowledgeAndSupport from "../pages/KnowledgeAndSupport";
import About from "../pages/About";
import Profile from "../pages/Profile";
import ResetPassword from "../pages/ResetPassword";
import ProfileLayout from "../components/profileComponents/ProfileLayout";
import ProfileEvents from "../pages/ProfileEvents";
import ProfileCourses from "../pages/ProfileCourses";
import CreateImportantTopic from "../pages/admin/contentManagement/importantTopics/CreateImportantTopic";
import ContentManagement from "../pages/admin/contentManagement/ContentManagement";
import ImportantTopic from "../pages/ImportantTopic";
import EditImportantTopic from "../pages/admin/contentManagement/importantTopics/EditImportantTopic";
import EditImportantTopics from "../pages/admin/contentManagement/importantTopics/EditImportantTopics";
import ActivationImportantTopics from "../pages/admin/contentManagement/importantTopics/ActivationImportantTopics";
import UserManagement from "../pages/admin/userManagement/UserManagement";
import ShowProfile from "../pages/admin/userManagement/ShowProfile";
import CreateEventComponent from "../components/adminComponents/contentManagemet/events/CreateEventComponent";
import EditEvents from "../pages/admin/contentManagement/events/EditEvents";
import EditEvent from "../pages/admin/contentManagement/events/EditEvent";
function Approuter() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />} />

        <Route path="/profile/:id" element={<ProfileLayout />}>
          <Route index element={<Profile />} />
          <Route path="events" element={<ProfileEvents />} />
          <Route path="courses" element={<ProfileCourses />} />
        </Route>
        {/* KnowledgeAndSupport */}
        {/* <Route path="/" element={<KnowledgeAndSupport />}>
          <Route index element={<Navigate replace to="guidelines" />} /> */}
        <Route path="guidelines" element={<Guidelines />} />
        <Route path="awarenesstools" element={<AwarenessTools />} />
        <Route path="courses" element={<TrainingCourses />} />
        <Route path="research" element={<Research />} />
        <Route path="safetyguides" element={<SafetyGuides />} />
        <Route path="*" element={<h2>not found</h2>} />
        {/* </Route> */}

        {/* About */}
        {/* <Route path="/" element={<About />}>
          <Route index element={<Navigate replace to="guidelines" />} /> */}

        <Route path="/pillarsmain" element={<PillarsMain />} />
        <Route index path="/aboutus" element={<AboutUs />} />
        <Route path="/activities" element={<Activity />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="/outputs" element={<Outputs />} />
        {/* </Route> */}

        <Route path="/supportservice" element={<SupportService />} />

        <Route exact path="/women" element={<Women />} />
        <Route exact path="/elderly" element={<Elderly />} />
        <Route exact path="/parents" element={<Parents />} />
        <Route exact path="/teachers" element={<Teachers />} />
        <Route exact path="/youth" element={<Youth />} />
        {/* <Route exact path="/keytopics" element={<KeyTopics />} /> */}
        <Route exact path="/important-topics" element={<ImportantTopics />} />

        <Route exact path="/competitions" element={<Competitions />} />
        <Route exact path="/conferences" element={<Conferences />} />
        <Route exact path="/workshops" element={<Workshops />} />
        <Route exact path="/seminars" element={<Seminar />} />
        <Route exact path="/webinars" element={<Webinars />} />
        <Route exact path="/training" element={<Training />} />
        <Route exact path="/pillarone" element={<PillarOne />} />
        <Route exact path="/pillartwo" element={<PillarTwo />} />
        <Route exact path="/pillarthree" element={<PillarThree />} />
        <Route exact path="/events" element={<Events />} />
        <Route exact path="/contactus" element={<ContactUs />} />
        <Route exact path="/reset-password" element={<ResetPassword />} />
        <Route
          exact
          path="/important-topics/:id"
          element={<ImportantTopic />}
        />

        {/* <Route
          path="/important-topics/create"
          element={<CreateImportantTopic />}
        /> */}

        <Route path="content-management" element={<ContentManagement />} />

        <Route
          path="content-management/important-topics/create"
          element={<CreateImportantTopic />}
        />
        <Route
          path="content-management/important-topics/edit/:id"
          element={<EditImportantTopic />}
        />

        <Route
          path="content-management/important-topics/edit"
          element={<EditImportantTopics />}
        />
        <Route
          path="content-management/important-topics/activation"
          element={<ActivationImportantTopics />}
        />
        {/* events */}
        <Route
          path="content-management/events/create"
          element={<CreateEventComponent />}
        />
        <Route path="content-management/events/edit" element={<EditEvents />} />
        <Route
          path="content-management/events/edit/:id"
          element={<EditEvent />}
        />
        <Route path="/" element={<UserManagement />}>
          <Route path="user-management">
            <Route index element={<Navigate to="activation" replace />} />
            <Route path="activation" element={<UserManagement />} />
          </Route>
        </Route>
        {/* <Route path="user-management" element={<UserManagement />} /> */}
        {/* <Route path="user-management/activation" element={<UserManagement />} /> */}
        <Route path="user-management/roles" element={<UserManagement />} />
        <Route path="user-management/password" element={<UserManagement />} />
        <Route path="user-management/:id" element={<ShowProfile />} />

        {/* <Route path="/content-management" element={<ContentManagement />} /> */}
        {/* targetGroupSkill */}
        {/* elderly */}
        <Route path="/" element={<SkillElderly />}>
          <Route index element={<Navigate replace to="skillelderly" />} />
          <Route path="skillelderly/:id" element={<SkillElderly />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* youth */}
        <Route path="/" element={<SkillYouth />}>
          <Route index element={<Navigate replace to="skillyouth" />} />
          <Route path="skillyouth/:id" element={<SkillYouth />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* parents */}
        <Route path="/" element={<SkillParents />}>
          <Route index element={<Navigate replace to="skillparents" />} />
          <Route path="skillparents/:id" element={<SkillParents />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* teachers */}
        <Route path="/" element={<SkillTeachers />}>
          <Route index element={<Navigate replace to="skillteachers" />} />
          <Route path="skillteachers/:id" element={<SkillTeachers />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* women */}
        <Route path="/" element={<SkillWomen />}>
          <Route index element={<Navigate replace to="skillwomen" />} />
          <Route path="skillwomen/:id" element={<SkillWomen />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>

        {/* targetGroupRisk */}
        {/* elderly */}
        <Route path="/" element={<RiskEldery />}>
          <Route index element={<Navigate replace to="riskelderly" />} />
          <Route path="riskelderly/:id" element={<RiskEldery />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* youth */}
        <Route path="/" element={<RiskYouth />}>
          <Route index element={<Navigate replace to="riskyouth" />} />
          <Route path="riskyouth/:id" element={<RiskYouth />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* parents */}
        <Route path="/" element={<RiskParents />}>
          <Route index element={<Navigate replace to="riskparents" />} />
          <Route path="riskparents/:id" element={<RiskParents />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* teachers */}
        <Route path="/" element={<RiskTeachers />}>
          <Route index element={<Navigate replace to="riskteachers" />} />
          <Route path="riskteachers/:id" element={<RiskTeachers />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* women */}
        <Route path="/" element={<RiskWomen />}>
          <Route index element={<Navigate replace to="riskwomen" />} />
          <Route path="riskwomen/:id" element={<RiskWomen />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>

        {/* targetGroupSupport */}
        {/* elderly */}
        <Route path="/" element={<SupportElderly />}>
          <Route index element={<Navigate replace to="supportelderly" />} />
          <Route path="supportelderly/:id" element={<SupportElderly />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* youth */}
        <Route path="/" element={<SupportYouth />}>
          <Route index element={<Navigate replace to="supportyouth" />} />
          <Route path="supportyouth/:id" element={<SupportYouth />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* parents */}
        <Route path="/" element={<SupportParents />}>
          <Route index element={<Navigate replace to="supportparents" />} />
          <Route path="supportparents/:id" element={<SupportParents />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* teachers */}
        <Route path="/" element={<SupportTeachers />}>
          <Route index element={<Navigate replace to="supportteachers" />} />
          <Route path="supportteachers/:id" element={<SupportTeachers />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
        {/* women */}
        <Route path="/" element={<SupportWomen />}>
          <Route index element={<Navigate replace to="supportwomen" />} />
          <Route path="supportwomen/:id" element={<SupportWomen />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>

        {/* important topic categories */}
        <Route path="/" element={<Support />}>
          <Route index element={<Navigate replace to="support" />} />
          <Route path="support/:id" element={<Support />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>

        <Route path="/" element={<Skill />}>
          <Route index element={<Navigate replace to="skill" />} />
          <Route path="skill/:id" element={<Skill />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>

        <Route path="/" element={<Risk />}>
          <Route index element={<Navigate replace to="risk" />} />
          <Route path="risk/:id" element={<Risk />} />
          <Route path="*" element={<h2>Not Found</h2>} />
        </Route>
      </Route>
    </Routes>
  );
}

export default Approuter;
