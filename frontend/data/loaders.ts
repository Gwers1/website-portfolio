import qs from "qs";
import { fetchAPI } from "@/utils/fetch-api";
import { getStrapiURL } from "@/utils/get-strapi-url";


const homePageQuery = qs.stringify(
  {
    populate:{
      blocks:{
        on:{
          "blocks.landing-page":{
            populate:{
              image:{
                fields: ["url", "alternativeText"]
              },
              logo:{
                populate:{
                  image:{
                    fields: ["url", "alternativeText"]
                  }
                }
              },
              contact:{
                populate:{
                  image:{
                    fields:["url", "alternativeText"]
                  }
                }
              },
              dev:{
                populate:{
                  image:{
                    fields:["url", "alternativeText"]
                  }
                }
              },
              blog:{
                populate:{
                  image:{
                    fields:["url", "alternativeText"]
                  }
                }
              },
              work:{
                populate:{
                  image:{
                    fields:["url", "alternativeText"]
                  }
                }
              }
            }
          }
        }
      }
    }
  }
)

export async function getHomePage() {
    const path = "/api/home-page";
    const BASE_URL = getStrapiURL();
    const url = new URL(path, BASE_URL)
    url.search = homePageQuery;

    return await fetchAPI(url.href, {method: "GET"});
}