<template>
  <div>
    <v-card elevation="1">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <p class="subtitle-1">
          {{ subtitle }}
        </p>
        <v-form :disabled="isClosed" >
        <v-card>
          <v-card-text>
            <v-simple-table>
              <template v-slot:default>
                <thead>
                  <tr>
                    <th class="text-left">
                      Domains
                    </th>
                    <th class="text-left">
                      YES
                    </th>
                    <th class="text-left">
                      NO
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                  >
                    <td>
                      <span class="font-weight-bold primary--text mr-2">Infrastructures</span>
                      <v-menu
                        v-model="dialog_menu"
                        :close-on-content-click="false"
                        :nudge-width="200"
                        max-width="400px"
                        offset-x
                        transition="fab-transition"
                      >
                        <template v-slot:activator="{ on: menu, attrs }">
                          <v-tooltip top>
                            <template v-slot:activator="{ on: tooltip }">
                              <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> <v-icon>mdi-help-circle-outline</v-icon> </a>
                            </template>
                            <span>Click to view definition/examples</span>
                          </v-tooltip>
                        </template>

                        <v-card color="blue lighten-3">
                          <v-card-text>
                            e.g. ICT infrastructure management, ICT infrastructure roadmap, ICT infrastructure plan, design and implementation, among others
                          </v-card-text>

                          <v-divider></v-divider>
                          <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn
                              color="primary"
                              text
                              @click="dialog_menu = false"
                            >
                              Close
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </v-menu>

                    </td>
                    <td class="text-center text-align-center">
                      <v-checkbox
                        label=""
                        :value="option_1"
                        v-model="response_form.Infrastructures"
                      ></v-checkbox>
                    </td>
                    <td>
                      <v-checkbox
                        label=""
                        :value="option_2"
                        v-model="response_form.Infrastructures"
                      ></v-checkbox>
                    </td>
                  </tr>
                  <tr
                  >
                    <td>
                      <span class="font-weight-bold primary--text mr-2">Teaching and Learning</span>
                      <v-menu
                        v-model="dialog_menu_2"
                        :close-on-content-click="false"
                        :nudge-width="200"
                        max-width="400px"
                        offset-x
                        transition="fab-transition"
                      >
                        <template v-slot:activator="{ on: menu, attrs }">
                          <v-tooltip top>
                            <template v-slot:activator="{ on: tooltip }">
                              <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> <v-icon>mdi-help-circle-outline</v-icon> </a>
                            </template>
                            <span>Click to view definition/examples</span>
                          </v-tooltip>
                        </template>

                        <v-card color="blue lighten-3">
                          <v-card-text>
                            e.g. Instructional Strategies, Instructional Materials Development Plans, Open Educational Resources (OERs), Massive Open Online Courses (MOOCs), Micro-credentialing, among others
                          </v-card-text>

                          <v-divider></v-divider>
                          <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn
                              color="primary"
                              text
                              @click="dialog_menu_2 = false"
                            >
                              Close
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </v-menu>
                    </td>
                    <td class="text-center text-align-center">
                      <v-checkbox
                        label=""
                        :value="option_1"
                        v-model="response_form.Teaching_and_Learning"
                      ></v-checkbox>
                    </td>
                    <td>
                      <v-checkbox
                        label=""
                        :value="option_2"
                        v-model="response_form.Teaching_and_Learning"
                      ></v-checkbox>
                    </td>
                  </tr>
                  <tr
                  >
                    <td>
                      <span class="font-weight-bold primary--text mr-2">Research Commons</span>
                      <v-menu
                        v-model="dialog_menu_3"
                        :close-on-content-click="false"
                        :nudge-width="200"
                        max-width="400px"
                        offset-x
                        transition="fab-transition"
                      >
                        <template v-slot:activator="{ on: menu, attrs }">
                          <v-tooltip top>
                            <template v-slot:activator="{ on: tooltip }">
                              <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> <v-icon>mdi-help-circle-outline</v-icon> </a>
                            </template>
                            <span>Click to view definition/examples</span>
                          </v-tooltip>
                        </template>

                        <v-card color="blue lighten-3">
                          <v-card-text>
                            e.g. Strategies for the acquisition/provision/establishment of technology-enabled research tools (plagiarism checker, statistical software, grammar check, among others), facilities (research centers, hubs, open communal spaces), and shareable resources (digital repository, digital publications, among others)
                          </v-card-text>

                          <v-divider></v-divider>
                          <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn
                              color="primary"
                              text
                              @click="dialog_menu_3 = false"
                            >
                              Close
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </v-menu>
                    </td>
                    <td class="text-center text-align-center">
                      <v-checkbox
                        label=""
                        :value="option_1"
                        v-model="response_form.Research_Commons"
                      ></v-checkbox>
                    </td>
                    <td>
                      <v-checkbox
                        label=""
                        :value="option_2"
                        v-model="response_form.Research_Commons"
                      ></v-checkbox>
                    </td>
                  </tr>
                  <tr
                  >
                    <td>
                      <span class="font-weight-bold primary--text mr-2">Institutional Support Systems</span>
                      <v-menu
                        v-model="dialog_menu_4"
                        :close-on-content-click="false"
                        :nudge-width="200"
                        max-width="400px"
                        offset-x
                        transition="fab-transition"
                      >
                        <template v-slot:activator="{ on: menu, attrs }">
                          <v-tooltip top>
                            <template v-slot:activator="{ on: tooltip }">
                              <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> <v-icon>mdi-help-circle-outline</v-icon> </a>
                            </template>
                            <span>Click to view definition/examples</span>
                          </v-tooltip>
                        </template>

                        <v-card color="blue lighten-3">
                          <v-card-text>
                            e.g. Strategies for Institutional Support Systems (Procurement, Library Management, Student Admission and Registration, Digitalized Payments, Digital Signatures, Materials and Inventory, among others)
                          </v-card-text>

                          <v-divider></v-divider>
                          <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn
                              color="primary"
                              text
                              @click="dialog_menu_4 = false"
                            >
                              Close
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </v-menu>
                    </td>
                    <td class="text-center text-align-center">
                      <v-checkbox
                        label=""
                        :value="option_1"
                        v-model="response_form.Institutional_Support_Systems"
                      ></v-checkbox>
                    </td>
                    <td>
                      <v-checkbox
                        label=""
                        :value="option_2"
                        v-model="response_form.Institutional_Support_Systems"
                      ></v-checkbox>
                    </td>
                  </tr>
                  <tr
                  >
                    <td>
                      <span class="font-weight-bold primary--text mr-2">Sustainability and Resiliency of Operations</span>
                      <v-menu
                        v-model="dialog_menu_5"
                        :close-on-content-click="false"
                        :nudge-width="200"
                        max-width="400px"
                        offset-x
                        transition="fab-transition"
                      >
                        <template v-slot:activator="{ on: menu, attrs }">
                          <v-tooltip top>
                            <template v-slot:activator="{ on: tooltip }">
                              <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> <v-icon>mdi-help-circle-outline</v-icon> </a>
                            </template>
                            <span>Click to view definition/examples</span>
                          </v-tooltip>
                        </template>

                        <v-card color="blue lighten-3">
                          <v-card-text>
                            e.g. Learning Continuity Plan, Business Continuity Plan, ICT Continuity Plan, among others
                          </v-card-text>

                          <v-divider></v-divider>
                          <v-card-actions>
                            <v-spacer></v-spacer>
                            <v-btn
                              color="primary"
                              text
                              @click="dialog_menu_5 = false"
                            >
                              Close
                            </v-btn>
                          </v-card-actions>
                        </v-card>
                      </v-menu>
                    </td>
                    <td class="text-center text-align-center">
                      <v-checkbox
                        label=""
                        :value="option_1"
                        v-model="response_form.Sustainability_and_Resiliency_of_Operations"
                      ></v-checkbox>
                    </td>
                    <td>
                      <v-checkbox
                        label=""
                        :value="option_2"
                        v-model="response_form.Sustainability_and_Resiliency_of_Operations"
                      ></v-checkbox>
                    </td>
                  </tr>
                </tbody>
              </template>
            </v-simple-table>
          </v-card-text>
        </v-card>
        </v-form>
      </v-card-text>
    </v-card>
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
          <v-btn color="primary" @click="confirmation_dialog.show = false" text>Okay</v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
    <!-- Confirmation Dialog Ends -->

  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
import { Promise, promised } from 'q';

export default {
  name: 'Question_2',

  data() {
    return {
      title: '1.2 Explicit strategy',
      subtitle: 'Does your institution have strategies for the digital transformation on the following domains?',

      previous: '/client/survey/form/1',
      next: '/client/survey/form/3',

      option_1: "YES",
      option_2: "NO",

      dialog_menu: false,
      dialog_menu_2: false,
      dialog_menu_3: false,
      dialog_menu_4: false,
      dialog_menu_5: false,
      overlay:false,


      response_form: {
        Infrastructures: null,
        Teaching_and_Learning: null,
        Research_Commons: null,
        Institutional_Support_Systems: null,
        Sustainability_and_Resiliency_of_Operations: null,
      },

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
    };
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
  },


  created() {
    this.getResponse_1_2();
  },

  
  beforeDestroy() {
    EventBus.$off('validateForm');
  },
  
  computed: {
    responded() {
      if(
        this.response_form.Infrastructures &&
        this.response_form.Teaching_and_Learning &&
        this.response_form.Research_Commons &&
        this.response_form.Institutional_Support_Systems &&
        this.response_form.Sustainability_and_Resiliency_of_Operations
      ){
        return true;
      }

      return false;
    },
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

  // watch: {
  //   response_form: {
  //     deep: true,
  //     handler() {
  //       this.saveReponse_1_2();
  //     },
  //   },
  // },


  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: this.previous, next: this.next, section: 1 })
    },

    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {      
        //   if(this.formIsValid()){
        //     this.saveReponse_1_2()
        //     .then(() => {
        //       this.$router.push(val);
        //     })
        //   }
        //   else{
        //     this.confirmation_dialog.title = 'Fields are required'
        //     this.confirmation_dialog.show = true;
        //     this.confirmation_dialog.color = 'red';
        //     this.confirmation_dialog.message = `Please fill out all fields.`;
        //   }
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },

    formIsValid(){      
      if(this.response_form.Infrastructures
      && this.response_form.Teaching_and_Learning
      && this.response_form.Research_Commons
      && this.response_form.Institutional_Support_Systems
      && this.response_form.Sustainability_and_Resiliency_of_Operations
      ){
        return true;
      }

      return false;
    },


    formatResponse(value){
      this.response_form.Infrastructures = value.explicit_strategies.find((val) => val.domain == 'Infrastructures').status;
      this.response_form.Teaching_and_Learning = value.explicit_strategies.find((val) => val.domain == 'Teaching and Learning').status;
      this.response_form.Research_Commons = value.explicit_strategies.find((val) => val.domain == 'Research Commons').status;
      this.response_form.Institutional_Support_Systems = value.explicit_strategies.find((val) => val.domain == 'Institutional Support Systems').status;
      this.response_form.Sustainability_and_Resiliency_of_Operations = value.explicit_strategies.find((val) => val.domain == 'Sustainability and Resiliency of Operations').status;
    },

    getResponse_1_2(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_1_2')
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.response);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },

    saveReponse_1_2(){
      return new Promise((resolve, reject) => {
        this.overlay = true;
        this.$store.dispatch('saveReponse_1_2', this.response_form)
        .then((response) => {
          this.overlay = false;
          resolve(response);
        })
        .catch((error) => {
          this.overlay = false;
          EventBus.$emit('showAlert', { status: true, type: 'error', message: `An error occured while saving your response! Please try again later`});
          reject(error);
        })
      })

    }
  },
};
</script>

<style lang="scss" scoped>

</style>