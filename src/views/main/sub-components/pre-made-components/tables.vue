<template>
  <div>
    <v-card-text>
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
                REMARKS<br>
                Use Code:
                <span class="my-1"></span>
                <br>
                1 - Adequate <br>
                2 - Needs to Acquire More <br>
                3 - Needs Upgrading <br>
                4 - Needs Replacemen
              </th>
            </tr>
          </thead>
          <tbody>
            <tr
            >
              <td>Mainframe</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Servers</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Desktop PC</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Laptop/Notebook</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Mobile Phones (acquired by the institution for specific purposes)</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Tablet PC</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Multi-function printer (print, copy, scan, etc.)</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Printer only</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Digital Camera (include DSLR, if any)</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Small Scanner (ex. flatbed scanner)</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>External Hard Drive</td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
            <tr
            >
              <td>Others, please specify:
                <br>
                <v-text-field
                  
                >

                </v-text-field>
              </td>
              <td class="text-center text-align-center pa-2">
                <v-text-field
                  solo
                  hide-details
                  v-model="selected"
                  label=""
                  value=""
                ></v-text-field>
              </td>
              <td class="pa-2">
                <v-autocomplete
                  :items="[1, 2, 3, 4]"
                  solo
                  hide-details
                >

                </v-autocomplete>
              </td>

            </tr>
          </tbody>
        </template>
      </v-simple-table>
    </v-card-text>
  </div>
</template>

<script>
export default {
  name: 'DxsurveyChedroxiComTables',

  data() {
    return {
      
    };
  },

  mounted() {
    
  },

  methods: {
    
  },
};
</script>

<style lang="scss" scoped>

</style>