import Image from "next/image";
import PaperActions from "./PaperActions";
import EmailLink from "./EmailLink";

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 6.75h18v10.5H3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M4 7.5 12 13l8-5.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ScholarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 4 3.5 8.8 12 13.5l8.5-4.7L12 4Z" fill="currentColor" />
      <path d="M7 12.5V16c0 1.9 2.4 3.5 5 3.5s5-1.6 5-3.5v-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6.2 8.3A1.55 1.55 0 1 0 6.2 5.2a1.55 1.55 0 0 0 0 3.1ZM4.9 9.9h2.6v8.2H4.9zM11.1 9.9h2.5V11h.04c.35-.66 1.2-1.36 2.47-1.36 2.64 0 3.13 1.74 3.13 4v4.46h-2.62v-3.95c0-.94-.02-2.15-1.31-2.15s-1.5 1.02-1.5 2.08v4.02h-2.7z" fill="currentColor" />
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.75 3.5h2.9l-6.34 7.24L21.75 20.5h-5.84l-4.57-5.98-5.24 5.98H3.2l6.78-7.75L2.85 3.5h5.99l4.13 5.46 4.78-5.46Zm-1.02 15.28h1.6L7.97 5.13H6.25l10.48 13.65Z" fill="currentColor" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M12 3.8a8.7 8.7 0 0 0-2.75 16.96c.43.08.59-.18.59-.41v-1.44c-2.41.53-2.92-1.02-2.92-1.02-.4-1-.96-1.26-.96-1.26-.78-.53.06-.52.06-.52.86.06 1.31.88 1.31.88.76 1.31 2 0.93 2.49.71.08-.55.3-.93.55-1.15-1.92-.22-3.94-.96-3.94-4.27 0-.95.34-1.72.89-2.33-.08-.22-.38-1.11.08-2.3 0 0 .73-.23 2.4.89a8.42 8.42 0 0 1 4.37 0c1.67-1.12 2.39-.88 2.39-.88.46 1.18.17 2.07.08 2.29.56.61.89 1.39.89 2.33 0 3.31-2.03 4.04-3.96 4.26.31.27.59.8.59 1.62v2.4c0 .23.15.5.59.41A8.7 8.7 0 0 0 12 3.8Z" fill="currentColor" />
    </svg>
  );
}

const metrics = [
  { value: "65+", label: "peer-reviewed publications", note: "Journal articles, conference papers, and book chapters." },
  { value: "5000+", label: "citations", note: "Across machine learning and applied AI." },
  { value: "24", label: "h-index", note: "From Google Scholar." },
  { value: "25+", label: "journals and conference venues served", note: "As reviewer or editor, including NeurIPS, the US National Science Foundation, IEEE, and Elsevier." },
];

const focusAreas = [
  {
    title: "AI for high-stakes applications",
    description:
      "Building and testing AI for areas like healthcare and finance, where a wrong decision affects real people.",
  },
  {
    title: "Interpretable AI for healthcare",
    description:
      "Machine learning for diagnosis, risk prediction, and clinical decision support, built so that clinicians can see how a model reached its answer.",
  },
  {
    title: "Applied machine learning",
    description:
      "Applying machine learning to real problems such as fraud detection, risk modelling, and decision support, and testing how well it works.",
  },
  {
    title: "Agentic AI & AI safety",
    description:
      "A newer focus: benchmarking large language models and AI agents, and making sure they are reliable and do what people intend, especially where mistakes are costly or can't be undone.",
  },
];

const publications = [
  {
    year: "2026",
    date: "2026",
    type: "Preprint",
    title:
      "Integration of Artificial Intelligence and Machine Learning into African Nutrition: Missed Opportunities for Public Health",
    authors:
      "Isabel Madzorera, Boma Levy-Braide, Tafadzwa Nyanhanda, Chinwe Obudulu, Biniyam Tesfaye Banjaw, Gugulethu Moyo, Mehreen Hai, and George Obaido",
    venue: "SSRN",
    abstract:
      "The African continent faces a myriad of problems affecting its food and nutrition systems, including the double burden of malnutrition, a complex coexistence of persistent undernutrition and micronutrient deficiencies and increasing obesity and diet-related non-communicable diseases, compounded by climate change. While artificial intelligence (AI) and machine learning (ML) are rapidly transforming healthcare and medicine, their integration into global nutrition and food systems trails significantly. In this Viewpoint, we argue that Africa cannot adequately address these systematic nutrition and health challenges without harnessing the strength of AI and machine learning-based tools, technologies and approaches, concurrently with proven, effective nutrition interventions. Current barriers to integrating AI in Africa include limited financial and technological resources, a lack of prospective data and sparse dietary data, limited analytical capacity, weak AI governance, and poor private sector engagement in public-good AI. High-income countries have prioritized precision nutrition, individualized risk prediction, and individual diet assessment tools. We argue that in Africa and other low- and middle-income countries, AI can be leveraged to enhance critical functions of nutrition systems, including service delivery, behavior change communication with chatbots and local language tools, nutrition surveillance, and evidence-informed decision-making, among other roles. To unlock this potential, African countries must invest in data systems and digital infrastructure, capacity building, research and innovation ecosystems, robust governance and ethics, and equitable frameworks. Ultimately, all these require global and local collaboration and funding to ensure the continent reaches its full potential.",
    pdf: "https://papers.ssrn.com/sol3/Delivery.cfm/7342920.pdf?abstractid=7342920&mirid=1",
    doi: "10.2139/ssrn.7342920",
    apa: "Madzorera, I., Levy-Braide, B., Nyanhanda, T., Obudulu, C., Banjaw, B. T., Moyo, G., Hai, M., & Obaido, G. (2026). Integration of Artificial Intelligence and Machine Learning into African Nutrition: Missed Opportunities for Public Health. https://doi.org/10.2139/ssrn.7342920",
    bibtex: "@article{Madzorera_2026,\n  title = {Integration of Artificial Intelligence and Machine Learning into African Nutrition: Missed Opportunities for Public Health},\n  doi = {10.2139/ssrn.7342920},\n  publisher = {Elsevier BV},\n  author = {Madzorera, Isabel and Levy-Braide, Boma and Nyanhanda, Tafadzwa and Obudulu, Chinwe and Banjaw, Biniyam Tesfaye and Moyo, Gugulethu and Hai, Mehreen and Obaido, George},\n  year = {2026}\n}",
  },
  {
    year: "2025",
    date: "March 2025",
    type: "Review article",
    title: "Deep Convolutional Neural Networks in Medical Image Analysis: A Review",
    authors: "Ibomoiye Domor Mienye, Theo G. Swart, George Obaido, Matt Jordan, and Philip Ilono",
    venue: "Information, 16(3), 195",
    abstract:
      "Deep convolutional neural networks (CNNs) have revolutionized medical image analysis by enabling the automated learning of hierarchical features from complex medical imaging datasets. This review provides a focused analysis of CNN evolution and architectures as applied to medical image analysis, highlighting their application and performance in different medical fields, including oncology, neurology, cardiology, pulmonology, ophthalmology, dermatology, and orthopedics. The paper also explores challenges specific to medical imaging and outlines trends and future research directions. This review aims to serve as a valuable resource for researchers and practitioners in healthcare and artificial intelligence.",
    pdf: "https://www.mdpi.com/2078-2489/16/3/195/pdf",
    doi: "10.3390/info16030195",
    apa: "Mienye, I. D., Swart, T. G., Obaido, G., Jordan, M., & Ilono, P. (2025). Deep Convolutional Neural Networks in Medical Image Analysis: A Review. Information, 16(3), 195. https://doi.org/10.3390/info16030195",
    bibtex: "@article{Mienye_2025,\n  title = {Deep Convolutional Neural Networks in Medical Image Analysis: A Review},\n  volume = {16},\n  doi = {10.3390/info16030195},\n  number = {3},\n  journal = {Information},\n  publisher = {MDPI AG},\n  author = {Mienye, Ibomoiye Domor and Swart, Theo G. and Obaido, George and Jordan, Matt and Ilono, Philip},\n  year = {2025},\n  month = Mar,\n  pages = {195}\n}",
  },
  {
    year: "2024",
    date: "July 2024",
    type: "Journal article",
    title:
      "Supervised Machine Learning in Drug Discovery and Development: Algorithms, Applications, Challenges, and Prospects",
    authors:
      "George Obaido, Ibomoiye Domor Mienye, Oluwaseun F. Egbelowo, Ikiomoye Douglas Emmanuel, Adeola Ogunleye, and collaborators",
    venue: "Machine Learning with Applications, 17, 100576",
    abstract:
      "Drug discovery and development is a time-consuming process that involves identifying, designing, and testing new drugs to address critical medical needs. In recent years, machine learning (ML) has played a vital role in technological advancements and has shown promising results in various drug discovery and development stages. ML can be categorized into supervised, unsupervised, semi-supervised, and reinforcement learning. Supervised learning is the most used category, helping organizations solve several real-world problems. This study presents a comprehensive survey of supervised learning algorithms in drug design and development, focusing on their learning process and succinct mathematical formulations, which are lacking in the literature. Additionally, the study discusses widely encountered challenges in applying supervised learning for drug discovery and potential solutions. This study will be beneficial to researchers and practitioners in the pharmaceutical industry as it provides a simplified yet comprehensive review of the main concepts, algorithms, challenges, and prospects in supervised learning.",
    pdf: "https://www.sciencedirect.com/science/article/pii/S2666827024000525",
    doi: "10.1016/j.mlwa.2024.100576",
    apa: "Obaido, G., Mienye, I. D., Egbelowo, O. F., Emmanuel, I. D., Ogunleye, A., Ogbuokiri, B., Mienye, P., & Aruleba, K. (2024). Supervised machine learning in drug discovery and development: Algorithms, applications, challenges, and prospects. Machine Learning with Applications, 17, 100576. https://doi.org/10.1016/j.mlwa.2024.100576",
    bibtex: "@article{Obaido_2024,\n  title = {Supervised machine learning in drug discovery and development: Algorithms, applications, challenges, and prospects},\n  volume = {17},\n  doi = {10.1016/j.mlwa.2024.100576},\n  journal = {Machine Learning with Applications},\n  publisher = {Elsevier BV},\n  author = {Obaido, George and Mienye, Ibomoiye Domor and Egbelowo, Oluwaseun F. and Emmanuel, Ikiomoye Douglas and Ogunleye, Adeola and Ogbuokiri, Blessing and Mienye, Pere and Aruleba, Kehinde},\n  year = {2024},\n  month = Sept,\n  pages = {100576}\n}",
  },
  {
    year: "2024",
    date: "August 2024",
    type: "Review article",
    title:
      "Recurrent Neural Networks: A Comprehensive Review of Architectures, Variants, and Applications",
    authors: "Ibomoiye Domor Mienye, Theo G. Swart, and George Obaido",
    venue: "Information, 15(9), 517",
    abstract:
      "Recurrent neural networks (RNNs) have significantly advanced the field of machine learning (ML) by enabling the effective processing of sequential data. This paper provides a comprehensive review of RNNs and their applications, highlighting advancements in architectures, such as long short-term memory (LSTM) networks, gated recurrent units (GRUs), bidirectional LSTM (BiLSTM), echo state networks (ESNs), peephole LSTM, and stacked LSTM. The study examines the application of RNNs to different domains, including natural language processing (NLP), speech recognition, time series forecasting, autonomous vehicles, and anomaly detection. Additionally, the study discusses recent innovations, such as the integration of attention mechanisms and the development of hybrid models that combine RNNs with convolutional neural networks (CNNs) and transformer architectures. This review aims to provide ML researchers and practitioners with a comprehensive overview of the current state and future directions of RNN research.",
    pdf: "https://www.mdpi.com/2078-2489/15/9/517/pdf",
    doi: "10.3390/info15090517",
    apa: "Mienye, I. D., Swart, T. G., & Obaido, G. (2024). Recurrent Neural Networks: A Comprehensive Review of Architectures, Variants, and Applications. Information, 15(9), 517. https://doi.org/10.3390/info15090517",
    bibtex: "@article{Mienye_2024,\n  title = {Recurrent Neural Networks: A Comprehensive Review of Architectures, Variants, and Applications},\n  volume = {15},\n  doi = {10.3390/info15090517},\n  number = {9},\n  journal = {Information},\n  publisher = {MDPI AG},\n  author = {Mienye, Ibomoiye Domor and Swart, Theo G. and Obaido, George},\n  year = {2024},\n  month = Aug,\n  pages = {517}\n}",
  },
  {
    year: "2024",
    date: "2024",
    type: "Journal article",
    title:
      "An Improved Framework for Detecting Thyroid Disease using Filter-based Feature Selection and Stacking Ensemble",
    authors:
      "George Obaido, Okechinyere Achilonu, Blessing Ogbuokiri, Chimeremma Sandra Amadi, and collaborators",
    venue: "IEEE Access, 12, 89098–89112",
    abstract:
      "In recent years, machine learning (ML) has become a pivotal tool for predicting and diagnosing thyroid disease. While many studies have explored the use of individual ML models for thyroid disease detection, the accuracy and robustness of these single-model approaches are often constrained by data imbalance and inherent model biases. This study introduces a filter-based feature selection and stacking-based ensemble ML framework, tailored specifically for thyroid disease detection. This framework capitalizes on the collective strengths of multiple base models by aggregating their predictions, aiming to surpass the predictive performance of individual models. Such an approach can also reduce screening time and costs considering few clinical attributes are used for diagnosis. Through extensive experiments conducted on a clinical thyroid disease dataset, the filter-based feature selection approach and the ensemble learning method demonstrated superior discriminative ability, reflected by improved receiver operating characteristic-area under the curve (ROC-AUC) scores of 99.9%. The proposed framework sheds light on the complementary strengths of different base models, fostering a deeper understanding of their joint predictive performance. Our findings underscore the potential of ensemble strategies to significantly improve the efficacy of ML-based detection of thyroid diseases, marking a shift from reliance on single models to more robust, collective approaches.",
    pdf: "https://repository.up.ac.za/bitstreams/dddf7abc-9694-4840-8bc9-f7c3acf148d9/download",
    doi: "10.1109/access.2024.3418974",
    apa: "Obaido, G., Achilonu, O., Ogbuokiri, B., Amadi, C. S., Habeebullahi, L., Ohalloran, T., Chukwu, C. W., Mienye, E. D., Aliyu, M., Fasawe, O., Modupe, I. A., Omietimi, E. J., & Aruleba, K. (2024). An Improved Framework for Detecting Thyroid Disease Using Filter-Based Feature Selection and Stacking Ensemble. IEEE Access, 12, 89098–89112. https://doi.org/10.1109/access.2024.3418974",
    bibtex: "@article{Obaido_2024,\n  title = {An Improved Framework for Detecting Thyroid Disease Using Filter-Based Feature Selection and Stacking Ensemble},\n  volume = {12},\n  doi = {10.1109/access.2024.3418974},\n  journal = {IEEE Access},\n  publisher = {Institute of Electrical and Electronics Engineers (IEEE)},\n  author = {Obaido, George and Achilonu, Okechinyere and Ogbuokiri, Blessing and Amadi, Chimeremma Sandra and Habeebullahi, Lawal and Ohalloran, Tony and Chukwu, Chidozie Williams and Mienye, Ebikella Domor and Aliyu, Mikail and Fasawe, Olufunke and Modupe, Ibukunola Abosede and Omietimi, Erepamo Job and Aruleba, Kehinde},\n  year = {2024},\n  pages = {89098--89112}\n}",
  },
  {
    year: "2023",
    date: "2023",
    type: "Book chapter",
    title: "Responsible AI in Africa—Challenges and Opportunities",
    authors: "Chinasa Okolo, Kehinde Aruleba, and George Obaido",
    venue: "Responsible AI in Africa, Springer, pp. 35–64",
    abstract:
      "This chapter provides an analysis into the factors that impact the effective adoption and successful implementation of artificial intelligence (AI) technologies in Africa. The study begins by defining the concept of “responsible AI” and what this means specifically for technologies developed and used within Africa. Further sections within the chapter present challenges including digital literacy, lack of local AI talent and governmental barriers that impede. The chapter also goes into an in-depth analysis of the AI startup and research landscape within the African continent, highlighting organisations of interest and concerning trends. ‘Challenges to effective AI adoption and Implementation in Africa’ concludes by envisioning what responsible AI could look like in the African context and provides actionable recommendations for making strides towards this goal.",
    pdf: "https://link.springer.com/chapter/10.1007/978-3-031-08215-3_3",
    doi: "10.1007/978-3-031-08215-3_3",
    apa: "Okolo, C. T., Aruleba, K., & Obaido, G. (2023). Responsible AI in Africa—Challenges and Opportunities. Responsible AI in Africa, 35–64. https://doi.org/10.1007/978-3-031-08215-3_3",
    bibtex: "@inbook{Okolo_2023,\n  title = {Responsible AI in Africa---Challenges and Opportunities},\n  isbn = {9783031082153},\n  doi = {10.1007/978-3-031-08215-3_3},\n  booktitle = {Responsible AI in Africa},\n  publisher = {Springer International Publishing},\n  author = {Okolo, Chinasa T. and Aruleba, Kehinde and Obaido, George},\n  year = {2023},\n  pages = {35--64}\n}",
  },
  {
    year: "2021",
    date: "March 2021",
    type: "Conference paper",
    title: "Narratives and Counternarratives on Data Sharing in and for Africa",
    authors:
      "Rediet Abebe, Kehinde Aruleba, Sara Kingsley, George Obaido, Sekou Remy, and collaborators",
    venue: "ACM Conference on Fairness, Accountability, and Transparency (FAccT)",
    abstract:
      "As machine learning and data science applications grow ever more prevalent, there is an increased focus on data sharing and open data initiatives, particularly in the context of the African continent. Many argue that data sharing can support research and policy design to alleviate poverty, inequality, and derivative effects in Africa. Despite the fact that the datasets in question are often extracted from African communities, conversations around the challenges of accessing and sharing African data are too often driven by non-African stakeholders. These perspectives frequently employ a deficit narratives, often focusing on lack of education, training, and technological resources in the continent as the leading causes of friction in the data ecosystem. We argue that these narratives obfuscate and distort the full complexity of the African data sharing landscape. In particular, we use storytelling via fictional personas built from a series of interviews with African data experts to complicate dominant narratives and to provide counternarratives. Coupling these personas with research on data practices within the continent, we identify recurring barriers to data sharing as well as inequities in the distribution of data sharing benefits. In particular, we discuss issues arising from power imbalances resulting from the legacies of colonialism, ethno-centrism, and slavery, disinvestment in building trust, lack of acknowledgement of historical and present-day extractive practices, and Western-centric policies that are ill-suited to the African context. After outlining these problems, we discuss avenues for addressing them when sharing data generated in the continent.",
    pdf: "https://arxiv.org/pdf/2103.01168",
    doi: "10.1145/3442188.3445897",
    apa: "Abebe, R., Aruleba, K., Birhane, A., Kingsley, S., Obaido, G., Remy, S. L., & Sadagopan, S. (2021). Narratives and Counternarratives on Data Sharing in Africa. Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency, 329–341. https://doi.org/10.1145/3442188.3445897",
    bibtex: "@inproceedings{Abebe_2021,\n  series = {FAccT '21},\n  title = {Narratives and Counternarratives on Data Sharing in Africa},\n  doi = {10.1145/3442188.3445897},\n  booktitle = {Proceedings of the 2021 ACM Conference on Fairness, Accountability, and Transparency},\n  publisher = {ACM},\n  author = {Abebe, Rediet and Aruleba, Kehinde and Birhane, Abeba and Kingsley, Sara and Obaido, George and Remy, Sekou L. and Sadagopan, Swathi},\n  year = {2021},\n  month = Mar,\n  pages = {329--341}\n}",
  },
];

const timeline = [
  {
    years: "2024-Now",
    role: "Research Program Director",
    place: "College of Computing, Data Science and Society, UC Berkeley",
    summary:
      "Lead AI research programmes and develop interdisciplinary research projects.",
  },
  {
    years: "2022-2025",
    role: "Director of Operations",
    place: "ACM Conference on Equity and Access in Algorithms, Mechanisms, and Optimization (EAAMO)",
    summary:
      "Led conference operations and oversaw the other organizing roles.",
  },
  {
    years: "2022-2024",
    role: "Research Fellow",
    place: "Berkeley Institute for Data Science & Center for Human-Compatible Artificial Intelligence, UC Berkeley",
    summary:
      "Led research projects on data systems and data science for social good, including international collaborations.",
  },
  {
    years: "2021-2022",
    role: "Postdoctoral Research Fellow",
    place: "Department of Computer Science and Engineering, UC San Diego",
    summary:
      "Studied how students learn computing and what helps them succeed, using data analysis.",
  },
  {
    years: "2016-2021",
    role: "Senior Lecturer",
    place: "Pearson Education, South Africa",
    summary:
      "Taught networking, software engineering, systems, information systems, and internet programming.",
  },
];

const projectAreas = [
  {
    area: "AI safety and agents",
    projects: [
      {
        title: "InfoSecBench",
        year: "2026",
        status: "In development",
        highlight: "250 scenarios \u00b7 5 categories",
        tech: ["Python", "LLM evaluation", "CLI"],
        description:
          "A 250-scenario benchmark that tests how large language models handle information security, from technical knowledge to resisting attacks.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/infosecbench" }],
      },
      {
        title: "NaijaRefuse-Bench",
        year: "2026",
        status: "Pilot",
        highlight: "30 requests \u00d7 3 language versions",
        tech: ["Benchmark design", "Multilingual evaluation"],
        description:
          "A pilot benchmark that checks whether models wrongly refuse harmless requests written in Nigerian Pidgin, or in a mix of English and Pidgin.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/NaijaRefuse-Bench" }],
      },
      {
        title: "AI Safety Toolkit Hub",
        year: "2026",
        status: "Live",
        highlight: "92 tools catalogued \u00b7 15 method guides",
        tech: ["Python", "Red teaming", "Agent safety"],
        image: "/projects/ai-safety-toolkit.webp",
        description:
          "A beginner's guide to testing AI models and agents for safety, with tutorials and a catalogue of 92 benchmarks, datasets, and tools.",
        links: [{ label: "Website", href: "https://rabeshi.github.io/AI-Safety-Toolkits/" }, { label: "Code", href: "https://github.com/rabeshi/AI-Safety-Toolkits" }],
      },
    ],
  },
  {
    area: "Healthcare AI",
    projects: [
      {
        title: "Medical Guardrail",
        year: "2026",
        status: "Prototype",
        tech: ["Python", "Gradio", "LLM Guard"],
        description:
          "A safety layer for medical chatbots that removes personal details, keeps prompts on approved topics, and checks answers against trusted medical sources.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Guardrails-app" }],
      },
      {
        title: "Paratuberculosis image classification",
        year: "2026",
        status: "Research code",
        highlight: "349 tissue images",
        tech: ["PyTorch", "Swin Transformer", "XGBoost"],
        description:
          "Classifies tissue images for Johne's disease in livestock by combining a Swin Transformer with texture features and XGBoost.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Paratuberculosis" }],
      },
    ],
  },
  {
    area: "Finance",
    projects: [
      {
        title: "Counterfactual explanations for credit risk",
        year: "2026",
        status: "Research code",
        highlight: "5 models \u00b7 3 datasets",
        tech: ["Python", "scikit-learn", "DiCE", "XGBoost"],
        description:
          "Compares how the choice of model changes the advice given to loan applicants predicted to default, across five models and three credit datasets.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/Counterfactuals-Credit-Risk" }],
      },
    ],
  },
  {
    area: "Public health and data",
    projects: [
      {
        title: "AfricWatch",
        year: "2026",
        status: "Live",
        highlight: "Malaria & HPV \u00b7 WHO data",
        tech: ["Next.js", "FastAPI", "Plotly"],
        image: "/projects/africwatch.webp",
        description:
          "A public platform that maps WHO data on malaria and HPV across Africa, with forecasts and risk scores for health planners.",
        links: [{ label: "Website", href: "https://africwatch.vercel.app/" }, { label: "Code", href: "https://github.com/rabeshi/AfricWatch" }],
      },
      {
        title: "Open South",
        year: "2023",
        status: "Live",
        tech: ["Python", "Docker", "udata"],
        image: "/projects/open-south.webp",
        description:
          "An open data platform for the Global South, which I presented at the Berkeley Institute for Data Science in 2023.",
        links: [{ label: "Website", href: "https://opensouth.io" }, { label: "Code", href: "https://github.com/rabeshi/Open-South-data" }],
      },
    ],
  },
  {
    area: "Applied LLMs",
    projects: [
      {
        title: "Legal research assistant",
        year: "2026",
        status: "Prototype",
        highlight: "4,000+ court judgments",
        tech: ["RAG", "Mistral", "Chroma", "Streamlit"],
        description:
          "A chatbot that searches more than 4,000 South African Supreme Court of Appeal judgments and summarises the cases relevant to a question.",
        links: [{ label: "Code", href: "https://github.com/rabeshi/SAlegalchat-bot" }],
      },
    ],
  },
  {
    area: "Research management",
    projects: [
      {
        title: "AI-Evidence Hub",
        year: "2026",
        status: "Prototype",
        tech: ["Next.js", "TypeScript", "Data visualisation"],
        image: "/projects/ai-evidence-hub.webp",
        description:
          "A prototype dashboard that helps African Science Granting Councils track grants, funding, project progress, and research outputs.",
        links: [{ label: "Website", href: "https://ai-evidence-hub.vercel.app" }, { label: "Code", href: "https://github.com/rabeshi/AI-EvidenceHub" }],
      },
    ],
  },
];

const service = [
  "Associate Editor for Neural Processing Letters, Molecular Oncology, and International Journal of Data Analytics and Smart Education",
  "Reviewer for NSF/NAIRR Pilot, NeurIPS (Datasets & Benchmarks), Elsevier, IEEE, Springer, JMIR, and MDPI venues",
  "Executive Committee and Director of Operations, ACM EAAMO Conference (2022-2025)",
  "Host, Berkeley Data Science Toolbox Talk Series",
];

const certifications = [
  { short: "PSM", name: "Professional Scrum Master", issuer: "Scrum.org" },
  { short: "PSPO", name: "Professional Scrum Product Owner", issuer: "Scrum.org" },
  { short: "P2", name: "PRINCE2", issuer: "AXELOS / PeopleCert" },
  { short: "ITIL", name: "ITIL v4", issuer: "AXELOS / PeopleCert" },
  { short: "AZ", name: "Microsoft Azure Fundamentals (AZ-900)", issuer: "Microsoft" },
];

const awards = [
  "Excellence in Advising and Student Services Award, UC Berkeley (2025)",
  "Best Paper Presentation Award, 6th ISCMI Conference (2019)",
  "Black in AI and ACM FAccT travel awards",
  "Postgraduate merit and research funding awards across MSc and PhD study",
];

function highlightGeorgeObaido(authors: string) {
  const parts = authors.split("George Obaido");

  return parts.flatMap((part, index) =>
    index < parts.length - 1
      ? [part, <strong key={`author-${index}`}>George Obaido</strong>]
      : [part]
  );
}

const socialLinks = [
  { label: "Email", href: "", icon: <MailIcon /> },
  { label: "Google Scholar", href: "https://scholar.google.com/citations?user=cCXONVYAAAAJ&hl=en&oi=ao", icon: <ScholarIcon /> },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/georgeobaido/", icon: <LinkedInIcon /> },
  { label: "GitHub", href: "https://github.com/rabeshi/", icon: <GitHubIcon /> },
  { label: "X", href: "https://x.com/Geobaido", icon: <XIcon /> },
];

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "George Obaido",
  honorificSuffix: "PhD",
  url: "https://gobaido.com",
  image: "https://gobaido.com/george-hero-portrait.jpg",
  jobTitle: "Research Program Director",
  worksFor: {
    "@type": "CollegeOrUniversity",
    name: "University of California, Berkeley",
    department: "College of Computing, Data Science and Society",
  },
  alumniOf: { "@type": "CollegeOrUniversity", name: "University of the Witwatersrand" },
  knowsAbout: [
    "Artificial intelligence",
    "Machine learning",
    "AI safety",
    "Agentic AI",
    "Interpretable machine learning",
    "Healthcare AI",
    "Large language model evaluation",
  ],
  sameAs: [
    "https://scholar.google.com/citations?user=cCXONVYAAAAJ",
    "https://www.linkedin.com/in/georgeobaido/",
    "https://github.com/rabeshi/",
    "https://x.com/Geobaido",
  ],
};

export default function Page() {
  return (
    <main className="page-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="wordmark" href="#home">
            George Obaido
          </a>
          <nav className="nav">
            <a href="#research">Research</a>
            <a href="#projects">Projects</a>
            <a href="#publications">Publications</a>
            <a href="#experience">Experience</a>
            <a href="#service">Service</a>
            <a href="#certifications">Certifications</a>
            <a href="#contact">Contact</a>
          </nav>
          <a className="button button-dark header-download" href="/George_Obaido_Research_Scientist_CV.pdf" target="_blank" rel="noreferrer">
            Download CV
          </a>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <p className="kicker">High-Stakes AI · Interpretable AI · Applied Machine Learning · Agentic AI &amp; AI Safety</p>
            <h1>
              Building trustworthy AI for when decisions matter.
            </h1>
            <p className="lead">
              I build and test machine learning systems for uses where mistakes are costly, such as
              clinical risk prediction and financial decisions. More recently, I have been benchmarking
              large language models and testing how safe and reliable they are.
            </p>
            <div className="hero-socials" aria-label="Profile links">
              {socialLinks.map((link) =>
                link.label === "Email" ? (
                  <EmailLink key={link.label} className="social-link" ariaLabel="Email" title="Email">
                    {link.icon}
                    <span>{link.label}</span>
                  </EmailLink>
                ) : (
                  <a key={link.label} className="social-link" href={link.href} target="_blank" rel="noreferrer" aria-label={link.label} title={link.label}>
                    {link.icon}
                    <span>{link.label}</span>
                  </a>
                )
              )}
            </div>
            <div className="hero-note">
              <span className="note-label">Currently</span>
              <p>
                Research Program Director at UC Berkeley, where I lead AI research programmes.
              </p>
            </div>
          </div>

          <div className="hero-visual">
            <div className="portrait-panel">
              <p className="portrait-caption">George Obaido, PhD · Research Leader</p>
              <div className="portrait-meta">
                <span>High-Stakes AI</span>
                <span>Interpretable AI</span>
                <span>Applied ML</span>
                <span>Agentic AI &amp; AI Safety</span>
              </div>
              <Image
                src="/george-hero-portrait.jpg"
                alt="George Obaido seated outdoors on a bench"
                width={1024}
                height={1536}
                priority
                className="portrait"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="metrics wrap">
        {metrics.map((metric) => (
          <article className="metric-card" key={metric.label}>
            <span className="metric-value">{metric.value}</span>
            <h2>{metric.label}</h2>
            <p>{metric.note}</p>
          </article>
        ))}
      </section>

      <section className="section wrap" id="research">
        <div className="section-intro">
          <p className="kicker">Research Focus</p>
          <h2>Research interests across domains.</h2>
          <p>
            My work comes back to one question: how do we build machine learning systems that
            people can understand and rely on, in settings where mistakes matter?
          </p>
        </div>
        <div className="focus-grid">
          {focusAreas.map((area) => (
            <article className="focus-card" key={area.title}>
              <h3>{area.title}</h3>
              <p>{area.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="projects">
        <div className="section-intro">
          <p className="kicker">Projects</p>
          <h2>Work across AI safety, health, finance, and public data.</h2>
          <p>
            Benchmarks, tools, and platforms I've built. Most are open source on GitHub.
          </p>
        </div>
        <div className="project-areas">
          {projectAreas.map((group) => (
            <div className="project-area" key={group.area}>
              <h3 className="project-area-title">{group.area}</h3>
              <ul className="project-list">
                {group.projects.map((project) => (
                  <li className={`project-item${"image" in project ? " has-image" : ""}`} key={project.title}>
                    <div className="project-body">
                      <div className="project-item-head">
                        <h4>{project.title}</h4>
                        <span className="project-links">
                          {project.links.map((link) => (
                            <a key={link.href} className="text-link" href={link.href} target="_blank" rel="noreferrer">
                              {link.label}
                            </a>
                          ))}
                        </span>
                      </div>
                      <p className="project-meta">
                        <span>{project.year}</span>
                        <span className={`project-status status-${project.status.toLowerCase().replace(/\s+/g, "-")}`}>
                          {project.status}
                        </span>
                        {"highlight" in project && <span className="project-highlight">{project.highlight}</span>}
                      </p>
                      <p>{project.description}</p>
                      <ul className="project-tech" aria-label="Tools used">
                        {project.tech.map((t) => (
                          <li key={t}>{t}</li>
                        ))}
                      </ul>
                    </div>
                    {"image" in project && (
                      <a className="project-shot" href={project.links[0].href} target="_blank" rel="noreferrer" tabIndex={-1} aria-hidden="true">
                        <Image src={project.image as string} alt="" width={960} height={600} sizes="(max-width: 720px) 100vw, 280px" />
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section publication-section" id="publications">
        <div className="wrap">
          <div className="section-intro section-intro-inline">
            <div>
              <p className="kicker">Publications</p>
              <h2>Selected papers</h2>
              <p>
                A few papers that best represent what I work on. The full list is on{" "}
                <a className="text-link" href="https://scholar.google.com/citations?user=cCXONVYAAAAJ&hl=en&oi=ao" target="_blank" rel="noreferrer">
                  Google Scholar
                </a>
                .
              </p>
            </div>
          </div>
          <div className="publication-list">
            {publications.map((item) => (
              <article className="publication-card" key={item.title}>
                <div className="publication-topline">
                  <span>{item.date}</span>
                  <span>{item.type}</span>
                </div>
                <h3>
                  <a className="publication-link" href={`https://doi.org/${item.doi}`} target="_blank" rel="noreferrer">
                    {item.title}
                  </a>
                </h3>
                <p className="publication-authors">{highlightGeorgeObaido(item.authors)}</p>
                <p className="publication-venue">{item.venue}</p>
                <PaperActions abstract={item.abstract} pdf={item.pdf} doi={item.doi} apa={item.apa} bibtex={item.bibtex} />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" id="experience">
        <div className="section-intro">
          <p className="kicker">Experience</p>
          <h2>Research, leadership, and teaching roles.</h2>
        </div>
        <div className="timeline">
          {timeline.map((item, index) => {
            const isCurrent = item.years.endsWith("Now");
            return (
              <article
                className={`timeline-item${isCurrent ? " is-current" : ""}`}
                key={`${item.years}-${item.role}`}
                style={{ "--i": index } as React.CSSProperties}
              >
                <span className="timeline-node" aria-hidden="true" />
                <div className="timeline-card">
                  <div className="timeline-meta">
                    <span className="timeline-years">{item.years}</span>
                    {isCurrent && <span className="timeline-badge">Current</span>}
                  </div>
                  <div className="timeline-content">
                    <h3>{item.role}</h3>
                    <p className="timeline-place">{item.place}</p>
                    <p>{item.summary}</p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section dual-section" id="service">
        <div className="wrap dual-grid">
          <article className="panel">
            <p className="kicker">Service</p>
            <h2>Professional service</h2>
            <ul className="bullet-list">
              {service.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article className="panel">
            <p className="kicker">Recognition</p>
            <h2>Awards</h2>
            <ul className="bullet-list">
              {awards.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        </div>
      </section>

      <section className="section wrap" id="certifications">
        <div className="section-intro">
          <p className="kicker">Certifications</p>
          <h2>Project management, IT service, and cloud certifications.</h2>
        </div>
        <div className="cert-grid">
          {certifications.map((cert) => (
            <article className="cert-card" key={cert.name}>
              <span className="cert-badge" aria-hidden="true">{cert.short}</span>
              <div>
                <h3>{cert.name}</h3>
                <p>{cert.issuer}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section wrap" id="contact">
        <div className="contact-banner">
          <div>
            <p className="kicker">Contact</p>
            <h2>Get in touch about research collaborations, talks, or mentoring.</h2>
          </div>
          <div className="contact-links">
            <EmailLink title="Send an email">rabeshi.george[at]gmail.com</EmailLink>
            <a href="/George_Obaido_Research_Scientist_CV.pdf" target="_blank" rel="noreferrer">
              Curriculum vitae
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
