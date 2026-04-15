<template>
  <div>
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.1 Hardware and ICT Equipment
    </v-alert>
 
    <v-card elevation="1" class="mt-4">
      <v-card-title>
        {{ title }}
      </v-card-title>
        <v-card-text>
          <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
          <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
          <v-simple-table>
            <template v-slot:default>
              <thead>
                <tr>
                  <th class="text-left">
                    TYPES
                  </th>
                  <th class="text-left">
                    TOTAL NUMBER OF FUNCTIONING UNITS ACQUIRED WITHIN THE LAST FIVE (5) YEARS
                  </th>
                  <th class="text-left">
                    REMARKS
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="(item,index) in response_form" :key="index+Math.random"
                  >
                  <td> {{ item.type }} </td>
                  <td class="text-center text-align-center pa-2">
                    <ValidationProvider v-slot="{ errors }" :name="`${item.type} total number`" rules="required">
                    <v-text-field
                      :error-messages="errors"
                      v-model="item.number"
                      @keypress="numbersOnly"
                      solo
                      hide-details="auto"
                    ></v-text-field>
                  </ValidationProvider>
                  </td>
                  <td class="pa-2">
                    <ValidationProvider v-slot="{ errors }" :name="`${item.type} remarks`" rules="required">
                    <v-autocomplete
                      :error-messages="errors"
                      v-model="item.remarks"
                      :items="remarks"
                      solo
                      clearable
                      hide-details="auto"
                    >
                    </v-autocomplete>
                  </ValidationProvider>
                  </td>

                </tr>
                <tr>
                  <td colspan="3" class="text-center pa-0">
                    <v-alert color="indigo" dark class="ma-0">
                      <v-row align="center">
                        <v-col class="grow text-left pa-0 ml-2">
                          Others, please specify
                        </v-col>
                        <v-col class="shrink pa-0">
                          <v-btn @click="addMore()" color="success" class="mr-4">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                        </v-col>
                      </v-row>
                    </v-alert>
                  </td>
                </tr>

                <tr
                  v-for="(other, index) in others"
                  :key="index"
                >
                  <td class="pa-2">
                    <ValidationProvider v-slot="{ errors }" name="This field">
                    <v-text-field
                      :error-messages="errors"
                      v-model="other.type"
                      outlined
                      dense
                      hide-details="auto"
                      label="Please specify"
                    >

                    </v-text-field>
                    </ValidationProvider>
                  </td>
                  <td class="text-center text-align-center pa-2">
                    <ValidationProvider v-slot="{ errors }" :name="`${other.type ? other.type : ''} total number`" :rules="other.type && other.type != '' ? 'required' : ''">
                    <v-text-field
                      :error-messages="errors"
                      v-model="other.number"
                      @keypress="numbersOnly"
                      solo
                      hide-details="auto"
                    ></v-text-field>
                  </ValidationProvider>
                  </td>
                  <td class="pa-2">
                    <div class="d-flex align-center">
                      <ValidationProvider class="w-100" v-slot="{ errors }" :name="`${other.type ? other.type : ''} remarks`" :rules="other.type && other.type != '' ? 'required' : ''">
                      <v-autocomplete
                        :error-messages="errors"
                        v-model="other.remarks"
                        :items="remarks"
                        solo
                        hide-details="auto"
                        clearable
                      >

                      </v-autocomplete>
                      </ValidationProvider>
                      <template v-if="index > 0 || others.length > 1">
                        <v-btn small fab color="error" class="ml-2" @click="remove(index)"><v-icon>mdi-delete</v-icon></v-btn>
                      </template>
                    </div>
                  </td>
                </tr>
              </tbody>
            </template>
          </v-simple-table>
          </v-form>
          </ValidationObserver>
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

  </div>
</template>

<script>
import { EventBus } from '@/event_bus';
var _ = require('lodash');

export default {
  name: 'Question_2.1.1',

  data() {
    return {
      sample: null,
      column: null,
      title: '2.1.1 Number of Computing Devices and Peripherals by Type and Acquired Within the Last Five Years',
      remarks: [
        "1 - Adequate",
        "2 - Needs to Acquire More",
        "3 - Needs Upgrading",
        "4 - Needs Replacement",
        "5 - Not Applicable"
      ],

      overlay: false,

      response_form: [
        {
          type: 'Mainframe',
          number: '',
          remarks: '',
        },
        
        {
          type: 'Servers',
          number: '',
          remarks: '',
        },
        {
          type: 'Desktop PC',
          number: '',
          remarks: '',
        },
        {
          type: 'Laptop/Notebook',
          number: '',
          remarks: '',
        },
        {
          type: 'Mobile Phones (acquired by the institution for specific purposes)',
          number: '',
          remarks: '',
        },
        {
          type: 'Tablet PC',
          number: '',
          remarks: '',
        },
        {
          type: 'Multi-function printer (print, copy, scan, etc.)',
          number: '',
          remarks: '',
        },
        {
          type: 'Printer only',
          number: '',
          remarks: '',
        },
        {
          type: 'Digital Camera (include DSLR, if any)',
          number: '',
          remarks: '',
        },
        {
          type: 'Small Scanner (ex. flatbed scanner)',
          number: '',
          remarks: '',
        },
        {
          type: 'External Hard Drive',
          number: '',
          remarks: '',
        },
      ],

      others: [
        {
          id: '',
          type: '',
          number: '',
          remarks: '',
        }
      ],

      q: 'q_1'
    };
  },

    
  beforeDestroy() {
    EventBus.$off('validateForm');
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
    this.getResponse_2();
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '', next: '/client/survey/form/section_2/2_1_2', section: 2 })
    },

    numbersOnly(evt) {
      const keysAllowed = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];
      const keyPressed = evt.key;
      if (!keysAllowed.includes(keyPressed)) {
        evt.preventDefault();
      } else {
        return true;
      }
    },


    activateEventListener(){
      EventBus.$on('validateForm', (val) => {
        this.$router.push(val);
        // try {          
        //   this.$refs.formObserver.validate().then((res) => {
        //     if(res){
        //       this.saveReponse_2()
        //       .then(() => {
        //         this.$router.push(val);
        //       })
        //     }
        //   })
        // } catch (error) {
        //   console.log(error); 
        // }
      });
    },

    addMore(){
      this.others.push({
          id: '',
          type: '',
          number: '',
          remarks: '',
        })
    },

    remove(index){
      this.others.splice(index, 1);
    },

    formatResponse(values){
      try {
        let response = values.find((val) => val.question_id == 105);

        if(response){
            response.computing_devices.forEach(element => {
              let item = this.response_form.find((val) => val.type == element.types);
              if(item){
                this.response_form[this.response_form.indexOf(item)].number = element.number;
                this.response_form[this.response_form.indexOf(item)].remarks = element.remarks;
              }
            });

            let others = response.computing_devices.filter((value) => value.others == 1);

            if(others.length > 0){
              others = others.map((value) => {
                return {
                  id: value.id,
                  type: value.types,
                  number: value.number,
                  remarks: value.remarks,
                }
              });

              this.others = others;
            } 
          }

         
        } catch (error) {
          console.log(error);
        }
    },


    getResponse_2(){
      this.overlay = true;
      setTimeout(() => {
        this.overlay = false;
      }, 1000);
      // this.overlay = true;
      // this.$store.dispatch('getResponse_2', { q: this.q })
      // .then((response) => {
      //   this.overlay = false;
      //   this.formatResponse(response.data.responses);
      // })
      // .catch((error) => {
      //   this.overlay = false;
      //   console.log(error);
      // })
    },


    saveReponse_2(showLoading = true){
      return new Promise((resolve, reject) => {
        
        this.overlay = showLoading;
        this.$store.dispatch('saveReponse_2', { responses: this.response_form, others: this.others, q: this.q})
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