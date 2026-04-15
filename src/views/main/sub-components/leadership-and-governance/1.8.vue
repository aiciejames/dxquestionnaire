  <template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          What services and processes of your institution are conducted digitally by means of computer hardware and software technology, internet, digital devices, among others? (Check all that apply).
        </p>
      </v-card-text>
    </v-card>
    <v-form :disabled="isClosed">
    <v-row>
      <v-col cols="12" md="6" lg="6" class="pa-0">
        <v-col cols="12" md="12" lg="12">
            <v-card elevation="1">
              <v-card-text>
                <p class="subtitle-1 font-weight-bold">Leadership and Governance</p>
                <v-checkbox
                  v-model="leadership_and_governance"
                  label="Strategic Planning and Management"
                  value="Strategic Planning and Management"
                  hide-details
                ></v-checkbox>
                <v-checkbox
                  v-model="leadership_and_governance"
                  label="Finance and Budgeting"
                  value="Finance and Budgeting"
                  hide-details
                ></v-checkbox>
                <v-checkbox
                  v-model="leadership_and_governance"
                  label="Human Resource Management"
                  value="Human Resource Management"
                  hide-details
                ></v-checkbox>
                <v-checkbox
                  v-model="leadership_and_governance"
                  label="Land Use Development"
                  value="Land Use Development"
                  hide-details
                ></v-checkbox>
                <v-checkbox
                  v-model="leadership_and_governance"
                  label="None"
                  value="None"
                  hide-details
                ></v-checkbox>
              </v-card-text>
            </v-card>
          </v-col>
          <v-col cols="12" md="12" lg="12">
          <v-card elevation="1">
            <v-card-text>
              <p class="subtitle-1 font-weight-bold">Teaching and Learning</p>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Instructional Management"
                value="Instructional Management"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Student Examinations"
                value="Student Examinations"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Classroom Management"
                value="Classroom Management"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Learning Management System"
                value="Learning Management System"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Plagiarism Prevention"
                value="Plagiarism Prevention"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Student Information System"
                value="Student Information System"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Faculty Information System"
                value="Faculty Information System"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="Mode of Delivery (i.e MOOCs, etc.)"
                value="Mode of Delivery (i.e MOOCs, etc.)"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="teaching_and_learning"
                label="None"
                value="None"
                hide-details
              ></v-checkbox>
            </v-card-text>
          </v-card>
        </v-col>
      </v-col>

      <v-col cols="12" md="6" lg="6">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1 font-weight-bold">Institutional Support Systems</p>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Procurement"
              value="Procurement"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Scholarships/Grant/Financial Aid"
              value="Scholarships/Grant/Financial Aid"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Student Admissions and Registration"
              value="Student Admissions and Registration"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Library Management"
              value="Library Management"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Website and Online Content Development"
              value="Website and Online Content Development"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Materials and Inventory"
              value="Materials and Inventory"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Digitized Payments"
              value="Digitized Payments"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Digital Signatures"
              value="Digital Signatures"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Online Surveys and Polls"
              value="Online Surveys and Polls"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Schedule Management System"
              value="Schedule Management System"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="Alumni Information System"
              value="Alumni Information System"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="External Affairs Management"
              value="External Affairs Management"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="IEC Productions"
              value="IEC Productions"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="institutional_support_systems"
              label="None"
              value="None"
              hide-details
            ></v-checkbox>
          </v-card-text>
        </v-card>
      </v-col>


      <v-col cols="12" md="6" lg="6">
        <v-card elevation="1">
          <v-card-text>
            <p class="subtitle-1 font-weight-bold">Research Commons</p>
            <v-checkbox
              v-model="research_commons"
              label="Digital Repository"
              value="Digital Repository"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="research_commons"
              label="Electronic Portfolios"
              value="Electronic Portfolios"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="research_commons"
              label="Digital Publications"
              value="Digital Publications"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="research_commons"
              label="AI-Assisted Research"
              value="AI-Assisted Research"
              hide-details
            ></v-checkbox>
            <v-checkbox
              v-model="research_commons"
              label="None"
              value="None"
              hide-details
            ></v-checkbox>
          </v-card-text>
        </v-card>
      </v-col>

      <v-col cols="12" md="6" lg="6" class="pa-0">
        <v-col cols="12" md="12" lg="12">
          <v-card elevation="1">
            <v-card-text>
              <p class="subtitle-1 font-weight-bold">Sustainability and Resiliency of Operations</p>
              <v-checkbox
                v-model="sustainability_and_resiliency"
                label="Monitoring and Performance Evaluation System"
                value="Monitoring and Performance Evaluation System"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="sustainability_and_resiliency"
                label="Business Continuity Management"
                value="Business Continuity Management"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="sustainability_and_resiliency"
                label="ICT Continuity Management"
                value="ICT Continuity Management"
                hide-details
              ></v-checkbox>
              <v-checkbox
                v-model="sustainability_and_resiliency"
                label="None"
                value="None"
                hide-details
              ></v-checkbox>
            </v-card-text>
          </v-card>
        </v-col>
        <v-col cols="12" md="12" lg="12">
          <v-card elevation="1">
            <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
            <v-form ref="form" @submit.prevent="handleSubmit(saveForm)" :disabled="isClosed">
            <v-card-text>
              <v-checkbox
                label="Others"
                value="Others"
                hide-details
                v-model="isOthers"
              ></v-checkbox>
              <v-row>
                <v-col cols="12" sm="12" md="12" lg="12">
                  <div class="d-flex align-top mt-2"
                    v-for="(other, index) in others"
                        :key="index"
                    >
                    <ValidationProvider v-slot="{ errors }" name="This field" :rules="isOthers ? 'required' : ''" class="w-100">
                      <v-text-field
                        :error-messages="errors"
                        v-model="other.other"
                        :disabled="!isOthers"
                        outlined
                        dense
                        label="Please specify"
                      >
        
                      </v-text-field>
                    </ValidationProvider>
                      <template v-if="index > 0 || others.length > 1">
                        <v-btn color="error" class="ml-2" @click="remove(index, other)">Remove <v-icon right>mdi-delete</v-icon></v-btn>
                      </template>
                      <template v-if="index == others.length - 1">
                        <v-btn :disabled="!isOthers" color="success" class="ml-2" @click="addMore()">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                      </template>
                    </div>
                </v-col>
              </v-row>
            </v-card-text>
            </v-form>
            </ValidationObserver>
          </v-card>
        </v-col>
      </v-col>
    </v-row>
    </v-form>
    <v-overlay
      :value="overlay"
      >
      <v-progress-circular
        indeterminate
        size="64"
      ></v-progress-circular>
    </v-overlay>

    <!-- Confirmation Dialog -->
    <v-dialog v-model="confirmation_dialog.show" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="confirmation_dialog.show = false" text>Cancel</v-btn>
          <v-btn color="primary" @click="removeConfirmed()">Yes</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

    <!-- Confirmation Dialog -->
    <v-dialog v-model="dialog_validation" max-width="650" persistent>
      <v-card>
        <v-toolbar :color="confirmation_dialog.color" dark>
          <v-icon left>
            {{ confirmation_dialog.icon }}
          </v-icon>
          {{ confirmation_dialog.title }}
        </v-toolbar>
        <v-card-text class="py-4 pt-6">
          <h3 class="font-weight-regular">
            <span v-html="confirmation_dialog.message">
            </span>
          </h3>
        </v-card-text>
        <v-card-actions class="pb-5 px-5">
          <v-spacer></v-spacer>
          <v-btn color="primary" @click="dialog_validation = false" text>Okay</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');

export default {
  name: 'Question_6',

  data() {
    return {
      title: '1.8 Digitalization of services and processes',
      subtitle: 'What aspects of your institution are conducted digitally? (Check all that apply).',
      previous: '/client/survey/form/7',
      next: '/client/survey/form/9',
      overlay: false,

      isOthers: null,

      leadership_and_governance: [],
      teaching_and_learning: [],
      research_commons: [],
      institutional_support_systems: [],
      sustainability_and_resiliency: [],

      others: [
        {
          id: "",
          other: ""
        }
      ],
      selected_index: null,

      /** Confirmation Dialog */
      confirmation_dialog: {
        icon: 'mdi-alert-circle',
        show: false,
        message: '',
        title: 'Confirmation',
        action: null,
        color: 'primary'
      },
      /** Confirmation Dialog Ends */
      dialog_validation: false,
    };
  },

  computed: {
    FORM_DATA(){
      return this.$store.getters.GET_FORM_DATA;
    },
    isClosed(){
      if(this.FORM_DATA && this.FORM_DATA.form_status && !this.FORM_DATA.form_status.status){
        return true;
      }

      return false;
    },
  
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },
  

  created() {
    this.getResponse_1_8();
  },

  watch: {
    leadership_and_governance() {
      this.saveReponse_1_8();
    },
    teaching_and_learning() {
      this.saveReponse_1_8();
    },
    research_commons() {
      this.saveReponse_1_8();
    },
    institutional_support_systems() {
      this.saveReponse_1_8();
    },
    sustainability_and_resiliency() {
      this.saveReponse_1_8();
    },
  },

  beforeDestroy() {
    EventBus.$off('saveOthers');
    EventBus.$off('validateForm');
  },
  

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);

        // try {      
        //   if(this.formIsValid()){
        //     this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_1_8(true)
        //       .then(() => {
        //         this.$router.push(val);
        //       })
        //     }
        //   })
        //   }
        //   else{
        //     let message = null;
        //     message = 'Please check at least one entry of the following:<br> <ul>';
            
        //     if(this.leadership_and_governance.length == 0){
        //       message += '<li>Leadership and Governance</li>';
        //     }
        //     if(this.teaching_and_learning.length == 0){
        //       message += '<li>Teaching and Learning</li>';
        //     }
        //     if(this.research_commons.length == 0){
        //       message += '<li>Research Commons</li>';
        //     }
        //     if(this.institutional_support_systems.length == 0){
        //       message += '<li>Institutional Support Systems</li>';
        //     }
        //     if(this.sustainability_and_resiliency.length == 0){
        //       message += '<li>Sustainability and Resiliency of Operations</li>';
        //     }

        //     message += '</ul>';


        //     this.confirmation_dialog.title = 'Fields are required'
        //     this.dialog_validation = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `${message}`;
        //   }
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },

    formIsValid(){    
      if(this.leadership_and_governance.length == 0 ||
        this.teaching_and_learning.length == 0 ||
        this.research_commons.length == 0 ||
        this.institutional_support_systems.length == 0 ||
        this.sustainability_and_resiliency.length == 0
      )
      {
        return false;
      }


      return true;
    },

    addMore(){
      this.others.push({ other: null, id: null })
    },

    remove(index, other){
      this.selected_index = index;
      if(other.other){
        this.confirmation_dialog.show = true;
        this.confirmation_dialog.color = 'red';
        this.confirmation_dialog.message = `Are you sure you want to <strong class='red--text'>remove</strong> <strong class='primary--text'>${other.other}</strong> ?`;
      }
      else{
        this.others.splice(index, 1);
      }
    },

    removeConfirmed(){
      this.others.splice(this.selected_index, 1);
      this.confirmation_dialog.show = false;
    },

    formatResponse(value, others){
      try {
        let leadership_and_governance = value.filter((val) => val.question_id == 100);
        let teaching_and_learning = value.filter((val) => val.question_id == 101);
        let research_commons = value.filter((val) => val.question_id == 102);
        let institutional_support_systems = value.filter((val) => val.question_id == 103);
        let sustainability_and_resiliency = value.filter((val) => val.question_id == 104);

        leadership_and_governance.forEach(item => {
          this.leadership_and_governance.push(item.answer);
        });
        teaching_and_learning.forEach(item => {
          this.teaching_and_learning.push(item.answer);
        });
        research_commons.forEach(item => {
          this.research_commons.push(item.answer);
        });
        institutional_support_systems.forEach(item => {
          this.institutional_support_systems.push(item.answer);
        });
        sustainability_and_resiliency.forEach(item => {
          this.sustainability_and_resiliency.push(item.answer);
        });

      } catch (error) {
        console.log(error);
      }

      try {
        if(others.length > 0){
          this.isOthers = "Others";
          this.others = [];
          others.forEach(other => {
            this.others.push({
              id: other.id,
              other: other.other
            });
          });
        } 
      } catch (error) {
        console.log(error);
      }
    },

    getResponse_1_8(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_8')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response, response.data.others);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_8(showLoading = false){
      // return new Promise((resolve, reject) => {
      //   this.overlay = showLoading;
      //   this.$store.dispatch('saveReponse_1_8', { 
      //     leadership_and_governance: this.leadership_and_governance,
      //     teaching_and_learning: this.teaching_and_learning,
      //     research_commons: this.research_commons,
      //     institutional_support_systems: this.institutional_support_systems,
      //     sustainability_and_resiliency: this.sustainability_and_resiliency,
      //     others: this.others 
      //   })
      //   .then((response) => {
      //     this.overlay = false;
      //     resolve(response);
      //   })
      //   .catch((error) => {
      //     this.overlay = false;
      //     EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while saving your response! Please try again later`});
      //     reject(error);
      //   })
      // })
    }
  },
};
</script>

<style lang="scss" scoped>

</style>