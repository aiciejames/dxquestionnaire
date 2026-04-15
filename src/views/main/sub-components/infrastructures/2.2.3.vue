<template>
  <div ref="question_div_location">
    <v-alert
      border="left"
      color="indigo"
      dark
      style="font-size:20px;"
    >
    2.2 Software Resources
    </v-alert>
    <ValidationObserver ref="formObserver" v-slot="{ handleSubmit }"> 
    <v-form ref="form" @submit.prevent="handleSubmit()" :disabled="overlay||isClosed">
    <v-card elevation="1" class="mt-4">
      <v-card-title>
        {{ title }}
      </v-card-title>
      <v-card-text>
        <v-card-text>
            <v-simple-table>
              <template v-slot:default>
                <thead>
                  <tr>
                    <th class="text-left">
                      OPERATING SYSTEM
                    </th>
                    <th class="text-center">
                      Lifetime License?
                    </th>
                    <th class="text-center">
                      If not, indicate the year of expiration
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                  v-for="(item,index) in response_form" :key="index+item.os"
                  >
                    <td> {{ item.os }} </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-md-flex justify-center align-center">
                        <v-checkbox
                          :disabled="item.expiration_year ? true : false"
                          v-model="item.lifetime_license"
                          value="Yes"
                          class="align-center justify-center"
                        ></v-checkbox>
                      </div>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <!-- <ValidationProvider v-slot="{ errors }" :name="`Year of expiration of ${item.os} OS`" :rules="!item.lifetime_license || item.lifetime_license != 'Yes' ? 'required' : ''"> -->
                      <ValidationProvider v-slot="{ errors }" :name="`Year of expiration of ${item.os} OS`">
                      <v-autocomplete
                        :disabled="item.lifetime_license == 'Yes'"
                        :error-messages="errors"
                        prepend-inner-icon="mdi-calendar"
                        :items="years"
                        outlined
                        hide-details="auto"
                        v-model="item.expiration_year"
                        clearable
                      >
                      </v-autocomplete>
                      </ValidationProvider>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="8" class="text-center pa-0">
                      <v-alert color="indigo" dark class="ma-0">
                        <v-row align="center">
                          <v-col class="grow pa-0 text-left ml-2">
                            Open Source OS, please specify
                          </v-col>
                          <v-col class="shrink pa-0">
                            <v-btn @click="addMoreOpenSource()" color="success" class="mr-4">Add More <v-icon right>mdi-plus</v-icon></v-btn>
                          </v-col>
                        </v-row>
                      </v-alert>
                    </td>
                  </tr>
                  <tr
                    v-for="(item, index) in openSources"
                    :key="index"
                  >
                    <td class="text-center text-align-center pa-2">
                      <v-text-field
                        outlined
                        dense
                        label="Please specify"
                        hide-details
                        v-model="item.os"
                      ></v-text-field>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-md-flex justify-center align-center">
                        <v-checkbox
                          v-model="item.lifetime_license"
                          class="align-center justify-center"
                          value="Yes"
                          :disabled="item.expiration_year ? true : false"
                        ></v-checkbox>
                      </div>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-flex align-center">
                        <v-col class="grow pa-0">
                          <div class="d-flex align-center">
                            <ValidationProvider v-slot="{ errors }" :name="`Year of expiration of ${item.os} OS`" :rules="item.os && (!item.lifetime_license || item.lifetime_license != 'Yes') ? 'required' : ''" class="w-100">
                            <v-autocomplete
                              :disabled="item.lifetime_license == 'Yes'"
                              :error-messages="errors"
                              prepend-inner-icon="mdi-calendar"
                              :items="years"
                              outlined
                              hide-details="auto"
                              v-model="item.expiration_year"
                              clearable
                            >
                            </v-autocomplete>
                            </ValidationProvider>
                          </div>
                        </v-col>
                        <v-col class="shrink pa-0">
                          <template v-if="index > 0 || openSources.length > 1">
                            <v-btn small fab color="error" class="ml-2 shrink" @click="removeOpenSource(index)"><v-icon>mdi-delete</v-icon></v-btn>
                          </template>
                        </v-col>
                      </div>
                    </td>
                  </tr>
                  <tr>
                    <td colspan="8" class="text-center pa-0">
                      <v-alert color="indigo" dark class="ma-0">
                        <v-row align="center">
                          <v-col class="grow pa-0 text-left ml-2">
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
                    v-for="(item, index) in others"
                    :key="index + Math.random"
                  >
                    <td class="text-center text-align-center pa-2">
                      <v-text-field
                        outlined
                        dense
                        label="Please specify"
                        hide-details
                        v-model="item.os"
                      ></v-text-field>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-md-flex justify-center align-center">
                        <v-checkbox
                          v-model="item.lifetime_license"
                          class="align-center justify-center"
                          value="Yes"
                          :disabled="item.expiration_year ? true : false"
                        ></v-checkbox>
                      </div>
                    </td>
                    <td class="text-center text-align-center pa-2">
                      <div class="d-flex align-center">
                        <v-col class="grow pa-0">
                          <div class="d-flex align-center">
                            <ValidationProvider v-slot="{ errors }" :name="`Year of expiration of ${item.os} OS`" :rules="((item.os) && (!item.lifetime_license || item.lifetime_license != 'Yes')) ? 'required' : ''" class="w-100">
                            <v-autocomplete
                              :disabled="item.lifetime_license == 'Yes'"
                              :error-messages="errors"
                              prepend-inner-icon="mdi-calendar"
                              :items="years"
                              outlined
                              hide-details="auto"
                              v-model="item.expiration_year"
                              clearable
                            >
                            </v-autocomplete>
                            </ValidationProvider>
                          </div>
                        </v-col>
                        <v-col class="shrink pa-0">
                          <template v-if="index > 0 || others.length > 1">
                            <v-btn small fab color="error" class="ml-2 shrink" @click="remove(index)"><v-icon>mdi-delete</v-icon></v-btn>
                          </template>
                        </v-col>
                      </div>
                    </td>
                  </tr>

                </tbody>
              </template>
            </v-simple-table>
          </v-card-text>
      </v-card-text>
    </v-card>
    </v-form>
    </ValidationObserver>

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
  name: 'Question_2.2.3',

  data() {
    return {
      column: null,
      title: '2.2.3 OS for Servers',

      q: 'q_6',
      overlay: false,

      response_form: [
        {
          os: 'Windows NT',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Windows 2000',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Windows Server 2003',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Windows Server 2008',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Windows Server 2012',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Windows Server 2019',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Windows Server 2022',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Solaris',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Open Solaris',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'OS/2',
          lifetime_license: '',
          expiration_year: ''
        },
        {
          os: 'Linux',
          lifetime_license: '',
          expiration_year: ''
        },
      ],

      openSources: [
        {
          id: "",
          os: "",
          lifetime_license: "",
          expiration_year: "",
        }
      ],

      others: [
        {
          id: "",
          os: "",
          lifetime_license: "",
          expiration_year: "",
        }
      ],

      years: [
        "2020",
        "2021",
        "2022",
        "2023",
        "2024",
        "2025",
        "2026",
        "2027",
        "2028",
        "2029",
        "2030",
        "2031",
        "2032",
        "2033",
        "2034",
        "2035",
        "2036",
        "2037",
        "2038",
        "2039",
        "2040",
        "2041",
        "2042",
        "2043",
        "2044",
        "2045",
        "2046",
        "2047",
        "2048",
        "2049",
        "2050",
        "2051",
        "2052",
        "2053",
        "2054",
        "2055",
        "2056",
        "2057",
        "2058",
        "2059",
        "2060",
        "2061",
        "2062",
        "2063",
        "2064",
        "2065",
        "2066",
        "2067",
        "2068",
        "2069",
        "2070",
        "2071",
        "2072",
        "2073",
        "2074",
        "2075",
        "2076",
        "2077",
        "2078",
        "2079",
        "2080",
        "2081",
        "2082",
        "2083",
        "2084",
        "2085",
        "2086",
        "2087",
        "2088",
        "2089",
        "2090",
        "2091",
        "2092",
        "2093",
        "2094",
        "2095",
        "2096",
        "2097",
        "2098",
        "2099",
        "2100",
        "2101",
        "2102",
        "2103",
        "2104",
        "2105",
        "2106",
        "2107",
        "2108",
        "2109",
        "2110",
        "2111",
        "2112",
        "2113",
        "2114",
        "2115",
        "2116",
        "2117",
        "2118",
        "2119",
        "2120",
        "2121",
        "2122",
        "2123",
        "2124",
        "2125",
        "2126",
        "2127",
        "2128",
        "2129",
        "2130",
        "2131",
        "2132",
        "2133",
        "2134",
        "2135",
        "2136",
        "2137",
        "2138",
        "2139",
        "2140",
        "2141",
        "2142",
        "2143",
        "2144",
        "2145",
        "2146",
        "2147",
        "2148",
        "2149",
        "2150",
        "2151",
        "2152",
        "2153",
        "2154",
        "2155",
        "2156",
        "2157",
        "2158",
        "2159",
        "2160",
        "2161",
        "2162",
        "2163",
        "2164",
        "2165",
        "2166",
        "2167",
        "2168",
        "2169",
        "2170",
        "2171",
        "2172",
        "2173",
        "2174",
        "2175",
        "2176",
        "2177",
        "2178",
        "2179",
        "2180",
        "2181",
        "2182",
        "2183",
        "2184",
        "2185",
        "2186",
        "2187",
        "2188",
        "2189",
        "2190",
        "2191",
        "2192",
        "2193",
        "2194",
        "2195",
        "2196",
        "2197",
        "2198",
        "2199",
        "2200",
      ],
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


  beforeDestroy() {
    EventBus.$off('validateForm');
  },

  mounted() {
    this.setNavigationButtons();
    this.activateEventListener();
    this.getResponse_2();
    setTimeout(() => {
      this.goToDiv();
    }, 1000);
  },

  methods: {
    setNavigationButtons(){
      this.$store.commit('SET_NAVIGATION_BUTTONS', { previous: '/client/survey/form/section_2/2_2_2', next: '/client/survey/form/section_2/2_2_4', section: 2 })
    },

    goToDiv(){
      this.$refs['question_div_location'].scrollIntoView({ behavior: 'smooth' });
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

    addMoreOpenSource(){
      this.openSources.push(
        {
          id: "",
          os: "",
          lifetime_license: "",
          expiration_year: "",
        }
      )
    },

    removeOpenSource(index){
      this.openSources.splice(index, 1);
    },


    addMore(){
      this.others.push(
        {
          id: "",
          os: "",
          lifetime_license: "",
          expiration_year: "",
        }
      )
    },

    remove(index){
      this.others.splice(index, 1);
    },


    formatResponse(values){
      try {
      
        let response = values.find((val) => val.question_id == 110);

        if(response){
            response.server_os.forEach(element => {
              let item = this.response_form.find((val) => val.os == element.os);
              if(item){
                this.response_form[this.response_form.indexOf(item)].lifetime_license = element.lifetime_license ? 'Yes' : null;
                this.response_form[this.response_form.indexOf(item)].expiration_year = element.expiration_year ? element.expiration_year.toString() : null;
              }
            });

            let openSources = response.server_os.filter((val) => val.open_source == 1);
            if(openSources.length > 0){
              this.openSources = openSources.map((val) => {
                return {
                  id: val.id,
                  os: val.os,
                  lifetime_license: val.lifetime_license ? 'Yes' : null,
                  expiration_year: val.expiration_year ? val.expiration_year.toString() : null,
                }
              })
            }

            let others = response.server_os.filter((val) => val.others == 1);

            if(others.length > 0){
              this.others = others.map((val) => {
                return {
                  id: val.id,
                  os: val.os,
                  lifetime_license: val.lifetime_license ? 'Yes' : null,
                  expiration_year: val.expiration_year ? val.expiration_year.toString() : null,
                }
              })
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
        this.$store.dispatch('saveReponse_2', { responses: this.response_form, open_sources: this.openSources, others: this.others, q: this.q})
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
  thead > tr > th{
    border: 1px solid grey !important;
  }
</style>