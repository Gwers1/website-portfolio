import qs from "qs";
import { fetchAPI } from "@/utils/fetch-api";
import { getStrapiURL } from "@/utils/get-strapi-url";

const BASE_URL = getStrapiURL();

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
    const url = new URL(path, BASE_URL)
    url.search = homePageQuery;
    return await fetchAPI(url.href, {method: "GET"});
}

const pageBySlugQuery = (slug: string) => qs.stringify(
  {
    filters:{
      slug:{
        $eq: slug,
      },
    },
    populate:{
      blocks:{
        on:{
          "blocks.info-block":{
            populate:{
              image:{
                fields: ["url", "alternativeText"],
              },
              icons:{
                populate:{
                  image:{
                    fields: ["url", "alternativeText"],
                  }
                }
              }
            }
          },
        }
      },
    }
  }
)

export async function getPageBySlug(slug: string){
  const path = "/api/pages";
  const url = new URL(path, BASE_URL);
  url.search = pageBySlugQuery(slug);
  return await fetchAPI(url.href, {method: "GET"});
}

const globalSettingQuery = qs.stringify({
    populate:{
      header: {
        populate: {
          homeLogo: {
            populate:{
                image:{
                  fields: ["url", "alternativeText"]
                }
              }
          },
          logoNavigation: {
            populate:{
                image:{
                  fields: ["url", "alternativeText"]
                }
              }
          },
          
        }
      }
    }
});

export async function getGlobalSetting(){
  const path = "/api/global";
  const url = new URL(path, BASE_URL);
  url.search = globalSettingQuery;
  return fetchAPI(url.href, {method: "GET"});
}