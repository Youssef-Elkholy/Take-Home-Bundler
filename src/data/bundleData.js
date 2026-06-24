const bundleData = {
  categories: [
    {
      slug: "cameras",
      title: "Choose your cameras",
      stepNumber: 1,
      stepIcon: "/images/icons/icon_1.png",
      nextStep: "sensors",
      products: [
        {
          slug: "Wyze-Cam-v4",
          title: "Wyze Cam v4",
          description: "The clearest Wyze Cam ever made",
          productImg: "/images/cameras/v4/Camv4.webp",
          price: {
            discount: 22,
            oldPrice: 35.98,
            newPrice: 27.98,
          },
          variants: [
            {
              id: "white",
              name: "white",
              variantImg: "/images/cameras/v4/variants/white_v4.webp",
            },
            {
              id: "grey",
              name: "grey",
              variantImg: "/images/cameras/v4/variants/grey_v4.webp",
            },
            {
              id: "black",
              name: "black",
              variantImg: "/images/cameras/v4/variants/black_v4.webp",
            },
          ],
        },
        {
          slug: "Wyze-Cam-Pan-v3",
          title: "Wyze Cam Pan v3",
          description: "360° pan and 180° tilt security camera",
          productImg: "/images/cameras/v3/CamPanv3.webp",
          price: {
            discount: 12,
            oldPrice: 39.98,
            newPrice: 34.98,
          },
          variants: [
            {
              id: "white",
              name: "white",
              variantImg: "/images/cameras/v3/variants/white_v3.webp",
            },
            {
              id: "black",
              name: "black",
              variantImg: "/images/cameras/v3/variants/black_v3.webp",
            },
          ],
        },
        {
          slug: "Wyze-Cam-Floodlight-v2",
          title: "Wyze Cam Floodlight v2",
          description:
            "2K floodlight camera with a 160° wide-angle view for your garage",
          productImg: "/images/cameras/v2/CamFloodlightv2.webp",
          price: {
            discount: 22,
            oldPrice: 89.98,
            newPrice: 69.98,
          },
          variants: [
            {
              id: "white",
              name: "white",
              variantImg: "/images/cameras/v2/variants/white_v2.webp",
            },
            {
              id: "black",
              name: "black",
              variantImg: "/images/cameras/v2/variants/black_v2.webp",
            },
          ],
        },
        {
          slug: "Wyze-Duo-Cam-Doorbell",
          title: "Wyze Duo Cam Doorbell",
          description: "Two cameras. Two views. Double the porch protection",
          productImg: "/images/cameras/doorBell.webp",
          price: {
            discount: null,
            oldPrice: null,
            newPrice: 69.98,
          },
          variants: [],
        },
        {
          slug: "Wyze-Battery-Cam-Pro",
          title: "Wyze Battery Cam Pro",
          description:
            "Protect anywhere. See everything in 2.5K HDR. No power outlet or electrician needed",
          productImg: "/images/cameras/batteryCam/BatteryCamPro.webp",
          price: {
            discount: null,
            oldPrice: null,
            newPrice: 89.98,
          },
          variants: [
            {
              id: "white",
              name: "white",
              variantImg:
                "/images/cameras/batteryCam/variants/white_battery.webp",
            },
            {
              id: "black",
              name: "black",
              variantImg:
                "/images/cameras/batteryCam/variants/black_battery.webp",
            },
          ],
        },
      ],
    },
    {
      slug: "sensors",
      title: "Choose your sensors",
      stepNumber: 2,
      stepIcon: "/images/icons/icon_3.png",
      nextStep: "protection",
      products: [
        {
          slug: "Wyze-Sense-Motion-Sensor",
          title: "Wyze Sense Motion Sensor",
          description: "",
          productImg: "/images/sensors/sensor_1.webp",
          price: {
            discount: null,
            oldPrice: null,
            newPrice: 59.98,
          },
          variants: [],
        },
        {
          slug: "Wyze-Sense-Hub-(Required)",
          title: "Wyze Sense Hub (Required)",
          description: "",
          productImg: "/images/sensors/sensor_2.webp",
          price: {
            discount: null,
            oldPrice: 29.92,
            newPrice: null,
            isFree: true,
          },
          variants: [],
        },
      ],
    },
    {
      slug: "protection",
      title: "Add extra protection",
      stepNumber: 3,
      nextStep: "plans",
      stepIcon: "/images/icons/icon_4.png",
      products: [
        {
          slug: "Wyze-MicroSD-Card(256GB)",
          title: "Wyze MicroSD Card (256GB)",
          description: "this is the Wyze MicroSD Card (256GB)",
          productImg: "/images/accessories/accessories_1.webp",
          price: {
            discount: null,
            oldPrice: null,
            newPrice: 41.96,
          },
          variants: [],
        },
      ],
    },
    {
      slug: "plans",
      title: "Choose your plan",
      stepNumber: 3,
      stepIcon: "/images/icons/icon_2.png",
      products: [
        {
          slug: "Cam-Unlimited-Plan",
          title: "Cam Unlimited Plan",
          description: "this is the unlimited cam plan for proffessional",
          productImg: "/images/plans/plan_1.webp",
          price: {
            discount: null,
            oldPrice: 12.99,
            newPrice: 9.99,
          },
          variants: [],
        },
      ],
    },
  ],
};

export default bundleData;
