import nextCoreWebVitals from "eslint-config-next/core-web-vitals"

const eslintConfig = [
  ...nextCoreWebVitals,
  {
    rules: {
      "react-hooks/set-state-in-effect": "off",
    },
  },
  { ignores: ["dist", "build", ".next", "src/components/_disabled/**"] },
]

export default eslintConfig
