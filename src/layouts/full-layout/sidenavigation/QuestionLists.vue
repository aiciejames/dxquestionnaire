<template>
  <div>
    <v-navigation-drawer
      v-model="drawer"
      fixed
      temporary
    >
      <v-list-item>
        <v-list-item-avatar>
          <v-avatar>
            <v-icon>mdi-play-circle-outline</v-icon>
          </v-avatar>
        </v-list-item-avatar>

        <v-list-item-content>
          <v-list-item-title class="primary--text font-weight-bold">{{ domain_title ? domain_title : '' }}</v-list-item-title>
        </v-list-item-content>
      </v-list-item>

      <v-divider></v-divider>

      <v-list dense>
        <v-list-item
          v-for="item in items"
          :key="item.title"
          :to="item.to"
          link
        >
        <v-tooltip right>
          <template v-slot:activator='{ on, attrs }'>
            <v-list-item-content v-on="on" v-bind="attrs">
              <v-list-item-title>{{ item.title }}</v-list-item-title>
            </v-list-item-content>
          </template>
          <span> {{ item.title }} </span>
          </v-tooltip>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>
  </div>
</template>
<script>
import { EventBus } from '@/event_bus';
export default {
    data() {
      return {
        drawer: null,
        domain_title: null,
        items: [],

        domain_1: [
          {
            title: "1.1 Is it part of your institution’s vision and mission statement to promote the institution’s Digital Transformation (DX) ?",
            to   : '/client/survey/form/1'
          },
          {
            title: "1.2 Does your institution have strategies for the digital transformation on the following domains?",
            to   : '/client/survey/form/2'
          },
          {
            title: "1.3 Does your institution have clear policies and guidelines to promote digital transformation.",
            to   : '/client/survey/form/3'
          },
          {
            title: "1.4 Does your institution emphasize alignment between institutional goals and efforts of its sub-units in digital priorities and planning?",
            to   : '/client/survey/form/4'
          },
          {
            title: "1.5 Does your institution include representation from key internal and external stakeholders on the governance of digital transformation?",
            to   : '/client/survey/form/5'
          },
          {
            title: "1.6 Does your institution have a budget to support digital transformation?",
            to   : '/client/survey/form/6'
          },
          {
            title: "1.7 Which of the following IT-Related Quality Management Systems your institution has guidelines for accreditation? Check all that apply.",
            to   : '/client/survey/form/7'
          },
          {
            title: "1.8 What services and processes of your institution are conducted digitally by means of computer hardware and software technology, internet, digital devices, among others? (Check all that apply).",
            to   : '/client/survey/form/8'
          },
          {
            title: "1.9 Does your institution use enterprise platforms to align services to institutional needs?",
            to   : '/client/survey/form/9'
          },
          {
            title: "1.10 Is digital transformation institutionalized in leadership and governance?",
            to   : '/client/survey/form/10'
          },
          {
            title: "1.11 Does your institution use data analytics / executive dashboards / decision support systems in exercising its leadership and governance?",
            to   : '/client/survey/form/11'
          },
          {
            title: "1.12 Is your institution’s IT-Related Quality Management Systems have been issued accreditation with any of the following? Check all that apply.",
            to   : '/client/survey/form/12'
          },
          {
            title: "1.13 Does your institution have cultural shifts by progressing toward shared institutional goals, emphasizing change management, and increasing in agility and flexibility to meet rapidly changing needs?",
            to   : '/client/survey/form/13'
          },
          {
            title: "1.13 Are IT leaders in your institution adopting innovative practices and technologies and strategically implementing those practices and technologies to support new institutional directions?",
            to   : '/client/survey/form/13'
          },
        ],

        domain_2: [
          {
            title: "2.1.1 Number of Computing Devices and Peripherals by Type and Acquired Within the Last Five Years",
            to   : '/client/survey/form/section_2/2_1_1'
          },
          {
            title: "2.1.2 Number of Computing Devices and Peripherals by Usage",
            to   : '/client/survey/form/section_2/2_1_2'
          },
          {
            title: "2.1.3 Number of Servers by Capacity and by Location",
            to   : '/client/survey/form/section_2/2_1_3'
          },
          {
            title: "2.2.1 Operating Systems (OS) for Stand-Alone PCs (Desktops and Laptops)",
            to   : '/client/survey/form/section_2/2_2_1'
          },
          {
            title: "2.2.2 OS for Workstations (Desktops and Laptops)",
            to   : '/client/survey/form/section_2/2_2_2'
          },
          {
            title: "2.2.3 OS for Servers",
            to   : '/client/survey/form/section_2/2_2_3'
          },
          {
            title: "2.2.4 Office Productivity / Automation Software",
            to   : '/client/survey/form/section_2/2_2_4'
          },
          {
            title: "2.3 Network Infrastructures",
            to   : '/client/survey/form/section_2/2_3_1'
          },
          {
            title: "2.4 Data Archiving",
            to   : '/client/survey/form/section_2/2_3_2'
          },
          {
            title: "2.5.1 Information Systems with Interoperability functions",
            to   : '/client/survey/form/section_2/2_3_3'
          },
          {
            title: "2.5.2 Databases (please include only existing databases)",
            to   : '/client/survey/form/section_2/2_3_4'
          },
          {
            title: "2.7.1 Which of the following aspects in data management are available in your institution? Check all that apply.",
            to   : '/client/survey/form/section_2/2_3_6'
          },
          {
            title: "2.8.1 Does your institution have a protection scheme for your ICT resources?",
            to   : '/client/survey/form/section_2/2_3_7'
          },
          {
            title: "2.9.1 Does your institution use the cloud in applications and data?",
            to   : '/client/survey/form/section_2/2_3_8'
          },
          {
            title: "2.9.2 Does your institution have a functional Data Center?",
            to   : '/client/survey/form/section_2/2_3_8'
          },
        ],

        domain_3: [
          {
            title: "3.1.1 Does your institution have a development plan for the digitization of the teaching and learning processes?",
            to   : '/client/survey/form/section_3/1'
          },
          {
            title: "3.1.2 How does your institution support the development of digitized enhanced learning (Please select just one option)",
            to   : '/client/survey/form/section_3/2'
          },
          {
            title: "3.1.3 Does your institution have adequate resources for digital teaching and learning?",
            to   : '/client/survey/form/section_3/3'
          },
          {
            title: "3.1.4 Does your institution use LMS for teaching & learning and management?",
            to   : '/client/survey/form/section_3/4'
          },
          {
            title: "3.5 Policies and Measures for Digitally Enhanced Teaching and Learning",
            to   : '/client/survey/form/section_3/5'
          },
          {
            title: "3.6.1 Are digitally enhanced teaching and learning considered in the internal quality assurance (QA) processes at your institution?",
            to   : '/client/survey/form/section_3/6'
          },
          {
            title: "3.7.1 Does your institution have a development plan for the digitalization of teaching and learning processes?",
            to   : '/client/survey/form/section_3/7'
          },
          {
            title: "3.8 Curricula and Modes of Delivery",
            to   : '/client/survey/form/section_3/8'
          },
          {
            title: "3.9.1 Does your institution offer Massive Open Online Courses (MOOCs) or other forms of open learning ?",
            to   : '/client/survey/form/section_3/9'
          },
          {
            title: "3.10 Support and Professional Development for Teaching Personnel towards Digitalization",
            to   : '/client/survey/form/section_3/10'
          },
          {
            title: "3.11.1 Does your institution have clear evidence of digital transformation of the teaching and learning processes ?",
            to   : '/client/survey/form/section_3/11'
          },
          {
            title: "3.12.1 Check the emerging technologies used by your institution in teaching and learning.",
            to   : '/client/survey/form/section_3/12'
          }
        ],
        
        domain_4: [
          {
            title: "4.1.1 Does your institution have a development plan for the establishment and operation of the Research Commons ?",
            to   : '/client/survey/form/section_4/1'
          },
          {
            title: "4.1.2 Does your institution have existing policies on the use of the Research Commons?",
            to   : '/client/survey/form/section_4/2'
          },
          {
            title: "4.3.1 Does your institution have the following tools for the establishment of Research Commons? Please check all that apply.",
            to   : '/client/survey/form/section_4/3'
          },
          {
            title: "4.4.1 Does your institution have the following functional facilities for Research Commons? (Please check all that apply).",
            to   : '/client/survey/form/section_4/4'
          },
          {
            title: "4.5.1 Does your institution have the following shareable resources for Research Commons? (Please check all that apply).",
            to   : '/client/survey/form/section_4/5'
          },
          {
            title: "4.6.1 Does your institution have existing guidelines on the use of the Research Commons involving partners and collaborators ?",
            to   : '/client/survey/form/section_4/6'
          },
          {
            title: "4.7.1 Does your institution have shared the following resources on Research Commons to other institutions? (Please check all that apply).",
            to   : '/client/survey/form/section_4/7'
          },
          {
            title: "4.8.1 Does your institution increase the research productivity through the establishment of research commons ?",
            to   : '/client/survey/form/section_4/8'
          },
          {
            title: "4.9.1 Does your institution have shared the following resources on Research Commons to other international partners, and vice versa? (Please check all that apply.)",
            to   : '/client/survey/form/section_4/9'
          },

        ],

        domain_5: [
          {
            title: "5.1.1 Does your institution have a development plan for the digitization of the Institutional Support systems ?",
            to   : '/client/survey/form/section_5/1'
          },
          {
            title: "5.2 Resources for Development and Management of Institutional Support Systems",
            to   : '/client/survey/form/section_5/2'
          },
          {
            title: "5.3.1 Does your institution have the following source/s of funding for the development and management of the Institutional Support Systems? Check all that apply.",
            to   : '/client/survey/form/section_5/3'
          },
          {
            title: "5.4.1 Which of the following Institutional Support Systems in your institution are already digitized? Check all that apply.",
            to   : '/client/survey/form/section_5/4'
          },
          {
            title: "5.5.1 Does your institution have a development plan for the digitalization of the institutional support systems ?",
            to   : '/client/survey/form/section_5/5'
          },
          {
            title: "5.6.1 Which of the following Institutional support systems in your institution are already digitalized ? Check all that apply.",
            to   : '/client/survey/form/section_5/6'
          },
          {
            title: "5.7.1 How did your institution develop, operate and manage your Institutional Support Systems ?",
            to   : '/client/survey/form/section_5/7'
          },
          {
            title: "5.8.1 Does your institution have institutionalized the utilization of the fully automated Institutional Support Systems ?",
            to   : '/client/survey/form/section_5/8'
          },
          {
            title: "5.9.1 Does your institution have functional mechanisms for the continuous enhancement and upgrading of the Institutional Support Systems depending on the varying needs of the users?",
            to   : '/client/survey/form/section_5/9'
          }
        ],

        domain_6: [
          {
            title: "6.1.1 Does your institution have a Learning Continuity Plan ?",
            to   : '/client/survey/form/section_6/1'
          },
          {
            title: "6.2.1 Does your institution have a Business Continuity Plan ?",
            to   : '/client/survey/form/section_6/2'
          },
          {
            title: "6.3.1 Does your institution have a ICT Continuity Plan ?",
            to   : '/client/survey/form/section_6/3'
          },
          {
            title: "6.4 Inventory of Personnel Competencies",
            to   : '/client/survey/form/section_6/4'
          },
          {
            title: "6.5.1 Does your institution have fully implemented its Learning Continuity Plan?",
            to   : '/client/survey/form/section_6/5'
          },
          {
            title: "6.6.1 Does your institution have fully implemented its Business Continuity Plan?",
            to   : '/client/survey/form/section_6/6'
          },
          {
            title: "6.7.1 Does your institution have fully implemented its ICT Continuity Plan?",
            to   : '/client/survey/form/section_6/7'
          },
          {
            title: "6.8.1 Does your institution have a functional training program for a digitally ready workforce?",
            to   : '/client/survey/form/section_6/8'
          },
          {
            title: "6.9.1 Generally, how do you describe the digital capability of your institution’s personnel (teaching and non-teaching)?",
            to   : '/client/survey/form/section_6/9'
          },
          {
            title: "6.10.1 Is your institution having workforce shifts by fostering new skills and competencies and responding to opportunities to reinvent human resource management?",
            to   : '/client/survey/form/section_6/10'
          },
          {
            title: "6.11 Digital Transformation of the institution in the Areas of Leadership and Governance, Infrastructures, Teaching and Learning, Research Commons, Institutional Support Systems.",
            to   : '/client/survey/form/section_6/11'
          },
          {
            title: "6.12 Connectivity Status Between and Among institutions",
            to   : '/client/survey/form/section_6/12'
          },
        ],

        domain_7: [
          {
            title: "7.1.1 Which of the following emerging technologies would you see as a development priority for your institution? (Please select one option for each item.)",
            to   : '/client/survey/form/section_7/1'
          },
          {
            title: "7.2.1 What are the enablers of digitally transformed teaching and learning in your institution? Please check all that apply:",
            to   : '/client/survey/form/section_7/2'
          },
          {
            title: "7.3.1 What are the barriers to digitally enhanced learning and teaching in your institution? Please check all that apply:",
            to   : '/client/survey/form/section_7/3'
          },
          {
            title: "7.4.1 To what extent does the digital transformation of your institution have impacted the following ?",
            to   : '/client/survey/form/section_7/4'
          }
        ]
      }
    },

    computed: {
      tab: {
        get() {
          return this.$store.getters.getActiveTab;
        },
        set(val) {
          this.$store.commit('SET_ACTIVE_TAB', val);
        },
      },
    },

    methods: {
      activateEventListener(){
        EventBus.$on('setQuestionLists', () => {
          let tab = this.tab;
          switch (tab) {
            case 'tab-1':
              this.items = this.domain_1;
              this.domain_title = "LEADERSHIP AND GOVERNANCE";
              break;
            case 'tab-2':
              this.items = this.domain_2;
              this.domain_title = "INFRASTRUCTURES";
              break;
            case 'tab-3':
              this.items = this.domain_3;
              this.domain_title = "TEACHING AND LEARNING";
              break;
            case 'tab-4':
              this.items = this.domain_4;
              this.domain_title = "RESEARCH COMMONS";
              break;
            case 'tab-5':
              this.items = this.domain_5;
              this.domain_title = "INSTITUTIONAL SUPPORT SYSTEMS";
              break;
            case 'tab-6':
              this.items = this.domain_6;
              this.domain_title = "SUSTAINABILITY AND RESILIENCY OF OPERATIONS";
              break;
            case 'tab-7':
              this.items = this.domain_7;
              this.domain_title = "OTHERS";
              break;
          
            default:
              break;
          }

          this.drawer = !this.drawer;
        })
      }
    },

    mounted() {
      this.activateEventListener();
    },
}
</script>
<style lang="">
  
</style>