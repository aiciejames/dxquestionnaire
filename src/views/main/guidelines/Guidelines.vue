<template>
  <v-container fluid class="down-top-padding">
    <v-row>
      <v-col cols="12" sm="12" lg="12" class="pa-0">
        <v-card flat class="mb-7 w-100">
          <v-card-text class="pa-5">
            <div class="d-sm-flex align-start">
              <h3 class="title font-weight-regular"><v-icon class="mt-n1" left>mdi-file</v-icon>  Guidelines</h3>
              <v-spacer></v-spacer>
              <div class="ml-auto">
                <v-btn :loading="loading" :disabled="loading" class="primary" @click="download()">Download <v-icon>mdi-download</v-icon></v-btn>
              </div>
            </div>
      
            <div>
              <vue-pdf-embed :source="pdfSource" />
            </div>
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import VuePdfEmbed from 'vue-pdf-embed/dist/vue2-pdf-embed'
export default {
  name: "Guidelines",
  components: {
    VuePdfEmbed
  },

  data: () => ({
    loading: false,
    // pdfSource: 'http://localhost:8080/DX-Guidelines-with-Assessment-Tool.pdf',
    // pdfSource: 'http://localhost:8000/storage/guidelines/DX-Guidelines-with-Assessment-Tool.pdf'
    // pdfSource: 'http://localhost:8000/guidelines/DX-Guidelines-with-Assessment-Tool.pdf',
  }),
  
  computed: {
    pdfSource() {
      return `https://dxsurvey.chedroxi.com/DX-Guidelines-with-Assessment-Tool.pdf`;
    },
  },

  methods: {

    download() {
      this.loading = true;
      this.$store.dispatch('downloadFile')
      .then((response) => {
        this.loading = false;
        this.saveFile(response, 'DX-Guidelines-with-Assessment-Tool.pdf');
      })
      .catch((error) => {
        this.loading = false;
        console.log();
      })
    },

    saveFile(response, filename) {
        const url = window.URL.createObjectURL(new Blob([response.data]));
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', filename);
        document.body.appendChild(link);
        link.click(); 
        link.remove();
        this.overlay = false;
    },
  },
};
</script>