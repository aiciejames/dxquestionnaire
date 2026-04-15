<template>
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
                    <a v-bind="attrs" v-on="{ ...tooltip, ...menu }" class="btn font-weight-bold primary--text"> Digital Transformation (DX) </a>
                  </template>
                  <span>Click to view definition/examples</span>
                </v-tooltip>
              </template>

              <v-card color="blue lighten-3">
                <v-card-text>
                  <p>
                    “DX is a series of deep and coordinated culture, workforce, and technology shifts that enable new educational and operating models and transform an institution’s business model,
                    strategic directions, and value proposition” (Brooks & McCormack, 2020). 
                  </p>
                  <p class="mb-0">
                    “DX is leveraging technologies to enable major education improvements, enhance learners and instructors’ experiences, and create new instructional models through policies,
                     planning, partnerships and support” (Martin and Xie, 2022).
                  </p>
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
</template>

<script>
export default {

}
</script>

<style>

</style>