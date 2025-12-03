import React, { useState, useMemo } from 'react';
import { ChevronDown, ChevronRight, Filter, Download, BarChart3, Grid3X3, List, Search, X, Check, Info } from 'lucide-react';

// Archetype Data - 131 MECE archetypes
const archetypes = [
  // PREDICT - Reduce Cost
  { capability: "Predict", valueDriver: "Reduce Cost", name: "Demand Forecasting", description: "Predict demand for products, services, or resources to optimize inventory and reduce waste", appliesWhere: "Planning decisions depend on future volume estimates; inventory or capacity must be allocated in advance; historical demand patterns exist" },
  { capability: "Predict", valueDriver: "Reduce Cost", name: "Resource Demand Prediction", description: "Forecast staffing, capacity, or resource needs to right-size operations", appliesWhere: "Labor or resource costs are significant; demand for resources fluctuates; overstaffing or understaffing creates cost or service issues" },
  { capability: "Predict", valueDriver: "Reduce Cost", name: "Maintenance Prediction", description: "Predict equipment failures before they occur to reduce downtime and repair costs", appliesWhere: "Physical equipment or assets are critical to operations; unplanned downtime is costly; sensor data or maintenance history exists" },
  
  // PREDICT - Grow Revenue
  { capability: "Predict", valueDriver: "Grow Revenue", name: "Sales Forecasting", description: "Predict revenue outcomes to guide sales strategy and resource allocation", appliesWhere: "Revenue planning drives resource decisions; pipeline data exists; sales cycles are predictable" },
  { capability: "Predict", valueDriver: "Grow Revenue", name: "Lead Scoring", description: "Score prospects by likelihood to convert, prioritizing high-value opportunities", appliesWhere: "Lead volume exceeds sales capacity; not all leads are equal value; historical conversion data exists" },
  { capability: "Predict", valueDriver: "Grow Revenue", name: "Customer Lifetime Value Prediction", description: "Predict long-term customer value to optimize acquisition spend and retention efforts", appliesWhere: "Customer relationships span multiple transactions; acquisition costs are significant; retention rates vary" },
  { capability: "Predict", valueDriver: "Grow Revenue", name: "Cross-Sell / Upsell Propensity", description: "Identify customers likely to purchase additional products or upgrades", appliesWhere: "Multiple products or tiers exist; existing customer base is substantial; purchase history data available" },
  
  // PREDICT - Mitigate Risk
  { capability: "Predict", valueDriver: "Mitigate Risk", name: "Fraud Detection Scoring", description: "Score transactions or activities by fraud likelihood for investigation prioritization", appliesWhere: "Financial transactions occur; fraud is a known risk; transaction volume is high" },
  { capability: "Predict", valueDriver: "Mitigate Risk", name: "Credit Risk Scoring", description: "Predict default probability for lending or credit decisions", appliesWhere: "Credit is extended to customers or partners; default risk varies; historical payment data exists" },
  { capability: "Predict", valueDriver: "Mitigate Risk", name: "Supplier Risk Prediction", description: "Forecast supplier reliability, financial health, or delivery issues", appliesWhere: "Supply chain dependencies exist; supplier performance varies; supplier disruption is costly" },
  { capability: "Predict", valueDriver: "Mitigate Risk", name: "Compliance Risk Scoring", description: "Identify high-risk areas, transactions, or entities requiring audit or review", appliesWhere: "Regulatory compliance is required; audit resources are limited; risk levels vary across entities" },
  
  // PREDICT - Improve CX
  { capability: "Predict", valueDriver: "Improve CX", name: "Churn Prediction", description: "Identify customers at risk of leaving to enable proactive retention", appliesWhere: "Customer retention is valuable; churn signals exist in behavior data; intervention can influence retention" },
  { capability: "Predict", valueDriver: "Improve CX", name: "Next Best Action Prediction", description: "Predict optimal next interaction, offer, or content for each customer", appliesWhere: "Multiple interaction options exist; customer context varies; personalization improves outcomes" },
  { capability: "Predict", valueDriver: "Improve CX", name: "Customer Satisfaction Prediction", description: "Forecast satisfaction scores to intervene before issues escalate", appliesWhere: "Customer satisfaction is measured; early intervention improves outcomes; satisfaction drivers are identifiable" },
  
  // PREDICT - Improve EX
  { capability: "Predict", valueDriver: "Improve EX", name: "Employee Attrition Prediction", description: "Identify flight-risk employees to enable proactive retention efforts", appliesWhere: "Employee turnover is costly; retention is a priority; employee data signals exist" },
  { capability: "Predict", valueDriver: "Improve EX", name: "Performance Prediction", description: "Forecast employee performance for development planning and early intervention", appliesWhere: "Performance management exists; early intervention improves outcomes; performance indicators are measurable" },
  { capability: "Predict", valueDriver: "Improve EX", name: "Skills Gap Prediction", description: "Predict future skill needs vs. current workforce capabilities", appliesWhere: "Skill requirements are evolving; training investment is significant; workforce planning is strategic" },
  
  // PREDICT - Accelerate Speed
  { capability: "Predict", valueDriver: "Accelerate Speed", name: "Project Timeline Prediction", description: "Forecast project completion dates based on historical patterns and current progress", appliesWhere: "Projects have deadlines; timeline accuracy matters; historical project data exists" },
  { capability: "Predict", valueDriver: "Accelerate Speed", name: "Approval Time Prediction", description: "Predict processing or approval times for planning and SLA management", appliesWhere: "Approval workflows exist; processing time varies; SLAs or deadlines apply" },
  { capability: "Predict", valueDriver: "Accelerate Speed", name: "Cycle Time Forecasting", description: "Forecast end-to-end process duration for capacity planning", appliesWhere: "Processes have measurable cycle times; capacity planning is needed; historical process data exists" },
  
  // GENERATE - Reduce Cost
  { capability: "Generate", valueDriver: "Reduce Cost", name: "Document Drafting Automation", description: "Auto-generate reports, memos, contracts, and standard documents from templates or data", appliesWhere: "Document creation is frequent; documents follow patterns or templates; manual drafting is time-consuming" },
  { capability: "Generate", valueDriver: "Reduce Cost", name: "Code Generation", description: "Generate code snippets, scripts, queries, or configurations from requirements", appliesWhere: "Software development or scripting occurs; repetitive coding patterns exist; developer time is valuable" },
  { capability: "Generate", valueDriver: "Reduce Cost", name: "Response Template Generation", description: "Create templated responses for common inquiries, tickets, or requests", appliesWhere: "High volume of similar inquiries; response patterns are identifiable; consistency improves quality" },
  
  // GENERATE - Grow Revenue
  { capability: "Generate", valueDriver: "Grow Revenue", name: "Marketing Content Generation", description: "Create ad copy, social posts, email campaigns, and promotional content", appliesWhere: "Marketing content is produced regularly; content needs vary by channel or segment; creative resources are constrained" },
  { capability: "Generate", valueDriver: "Grow Revenue", name: "Proposal Generation", description: "Auto-generate sales proposals, quotes, and pitch materials from opportunity data", appliesWhere: "Sales proposals are customized; proposal creation takes significant time; win rates vary by proposal quality" },
  { capability: "Generate", valueDriver: "Grow Revenue", name: "Product Description Generation", description: "Create compelling product listings, descriptions, and specifications", appliesWhere: "Product catalog is large; descriptions affect conversion; manual writing is bottleneck" },
  
  // GENERATE - Mitigate Risk
  { capability: "Generate", valueDriver: "Mitigate Risk", name: "Audit Documentation Generation", description: "Auto-generate audit trails, evidence packages, and compliance documentation", appliesWhere: "Audit documentation is required; documentation is time-consuming; compliance deadlines exist" },
  { capability: "Generate", valueDriver: "Mitigate Risk", name: "Policy Document Generation", description: "Draft policies, procedures, and compliance materials from requirements", appliesWhere: "Policy documentation is extensive; regulatory requirements change; policy updates are frequent" },
  { capability: "Generate", valueDriver: "Mitigate Risk", name: "Incident Report Generation", description: "Create structured incident reports from raw inputs and investigation notes", appliesWhere: "Incident reporting is required; reports follow standard formats; timely reporting is important" },
  
  // GENERATE - Improve CX
  { capability: "Generate", valueDriver: "Improve CX", name: "Personalized Content Generation", description: "Create tailored content, recommendations, and communications for individual customers", appliesWhere: "Customer preferences vary; personalization improves engagement; customer data is available" },
  { capability: "Generate", valueDriver: "Improve CX", name: "Response Generation", description: "Generate contextual, personalized responses to customer inquiries", appliesWhere: "Customer inquiries are frequent; response quality affects satisfaction; context improves relevance" },
  { capability: "Generate", valueDriver: "Improve CX", name: "Recommendation Explanations", description: "Generate human-readable explanations for AI-driven recommendations", appliesWhere: "AI recommendations are made; customer trust requires transparency; explanation improves adoption" },
  
  // GENERATE - Improve EX
  { capability: "Generate", valueDriver: "Improve EX", name: "Training Content Generation", description: "Create learning materials, quizzes, guides, and onboarding content", appliesWhere: "Training content is needed; subject matter changes frequently; L&D resources are limited" },
  { capability: "Generate", valueDriver: "Improve EX", name: "Meeting Summary Generation", description: "Auto-generate meeting notes, action items, and follow-up tasks", appliesWhere: "Meetings are frequent; note-taking is inconsistent; action items get lost" },
  { capability: "Generate", valueDriver: "Improve EX", name: "Knowledge Article Generation", description: "Create internal knowledge base content from expert inputs and existing documents", appliesWhere: "Institutional knowledge is siloed; documentation is incomplete; experts are time-constrained" },
  
  // GENERATE - Accelerate Speed
  { capability: "Generate", valueDriver: "Accelerate Speed", name: "First Draft Generation", description: "Create initial drafts of documents, analyses, or deliverables for human refinement", appliesWhere: "Blank page problem exists; drafts require significant iteration; human review is final step" },
  { capability: "Generate", valueDriver: "Accelerate Speed", name: "Design Concept Generation", description: "Generate design options, variations, and prototypes rapidly", appliesWhere: "Design iteration is needed; exploring options is valuable; design resources are constrained" },
  { capability: "Generate", valueDriver: "Accelerate Speed", name: "Test Case Generation", description: "Auto-generate test scenarios and test data from requirements or specifications", appliesWhere: "Testing is required; test coverage is important; manual test creation is slow" },
  
  // EXTRACT - Reduce Cost
  { capability: "Extract", valueDriver: "Reduce Cost", name: "Invoice Data Extraction", description: "Extract line items, amounts, terms, and vendor details from invoices", appliesWhere: "Invoice volume is high; manual data entry is current practice; invoice formats vary" },
  { capability: "Extract", valueDriver: "Reduce Cost", name: "Contract Data Extraction", description: "Pull key terms, dates, obligations, and parties from contracts", appliesWhere: "Contract volume is significant; manual review is time-consuming; contract data informs decisions" },
  { capability: "Extract", valueDriver: "Reduce Cost", name: "Form Processing Automation", description: "Extract structured data from unstructured forms, applications, and documents", appliesWhere: "Forms are submitted in volume; data entry is manual; form formats vary" },
  
  // EXTRACT - Grow Revenue
  { capability: "Extract", valueDriver: "Grow Revenue", name: "Competitive Intelligence Extraction", description: "Extract insights from competitor materials, filings, and public information", appliesWhere: "Competitive landscape matters; competitor information is available; manual monitoring is incomplete" },
  { capability: "Extract", valueDriver: "Grow Revenue", name: "Market Signal Extraction", description: "Pull trends and signals from news, social media, and research sources", appliesWhere: "Market trends inform strategy; information sources are numerous; manual monitoring is impractical" },
  { capability: "Extract", valueDriver: "Grow Revenue", name: "Customer Insight Extraction", description: "Extract needs, preferences, and pain points from customer communications", appliesWhere: "Customer feedback exists in unstructured form; insights inform product or service decisions" },
  
  // EXTRACT - Mitigate Risk
  { capability: "Extract", valueDriver: "Mitigate Risk", name: "Regulatory Change Extraction", description: "Extract relevant changes from regulatory publications and legal updates", appliesWhere: "Regulatory compliance is required; regulations change frequently; manual monitoring is resource-intensive" },
  { capability: "Extract", valueDriver: "Mitigate Risk", name: "Contract Risk Extraction", description: "Identify risky clauses, non-standard terms, and unfavorable conditions in contracts", appliesWhere: "Contract review is required; risk varies by clause; legal review is bottleneck" },
  { capability: "Extract", valueDriver: "Mitigate Risk", name: "Incident Data Extraction", description: "Extract structured data from incident reports, logs, and investigation notes", appliesWhere: "Incidents are documented in unstructured text; pattern analysis is valuable" },
  
  // EXTRACT - Improve CX
  { capability: "Extract", valueDriver: "Improve CX", name: "Feedback Theme Extraction", description: "Extract themes, issues, and sentiments from customer feedback and reviews", appliesWhere: "Customer feedback is collected; feedback volume exceeds manual analysis; themes inform improvements" },
  { capability: "Extract", valueDriver: "Improve CX", name: "Intent Extraction", description: "Identify customer intent from inquiries, searches, and interactions", appliesWhere: "Customer inquiries occur; routing or response depends on intent; intent is implicit in language" },
  { capability: "Extract", valueDriver: "Improve CX", name: "Sentiment Extraction", description: "Extract emotional tone and satisfaction signals from customer communications", appliesWhere: "Customer communications exist; sentiment affects handling priority; escalation depends on tone" },
  
  // EXTRACT - Improve EX
  { capability: "Extract", valueDriver: "Improve EX", name: "Resume Data Extraction", description: "Extract skills, experience, qualifications, and attributes from resumes", appliesWhere: "Hiring volume is significant; resume screening is manual; candidate matching is needed" },
  { capability: "Extract", valueDriver: "Improve EX", name: "Survey Insight Extraction", description: "Extract themes and insights from employee survey open-ended responses", appliesWhere: "Employee surveys include free text; response volume exceeds manual analysis" },
  { capability: "Extract", valueDriver: "Improve EX", name: "Expertise Extraction", description: "Identify subject matter experts from communications, documents, and contributions", appliesWhere: "Expertise is distributed; finding experts is difficult; knowledge sharing is valued" },
  
  // EXTRACT - Accelerate Speed
  { capability: "Extract", valueDriver: "Accelerate Speed", name: "Document Summarization", description: "Extract key points, findings, and conclusions from lengthy documents", appliesWhere: "Documents are long; reading time is significant; key points drive decisions" },
  { capability: "Extract", valueDriver: "Accelerate Speed", name: "Email Triage Extraction", description: "Extract action items, urgency, and routing information from emails", appliesWhere: "Email volume is high; emails require action or routing; prioritization is manual" },
  { capability: "Extract", valueDriver: "Accelerate Speed", name: "Research Synthesis Extraction", description: "Extract and synthesize findings from multiple research sources", appliesWhere: "Research informs decisions; multiple sources must be reviewed; synthesis is time-consuming" },
  
  // OPTIMIZE - Reduce Cost
  { capability: "Optimize", valueDriver: "Reduce Cost", name: "Schedule Optimization", description: "Optimize staff, resource, production, or appointment schedules", appliesWhere: "Scheduling is complex; constraints must be balanced; manual scheduling is suboptimal" },
  { capability: "Optimize", valueDriver: "Reduce Cost", name: "Route Optimization", description: "Optimize delivery, service, sales, or travel routes", appliesWhere: "Travel or delivery occurs; routes are planned; fuel or time costs are significant" },
  { capability: "Optimize", valueDriver: "Reduce Cost", name: "Inventory Optimization", description: "Optimize stock levels, reorder points, and inventory allocation across locations", appliesWhere: "Inventory is held; stockouts or overstock are costly; demand varies by location" },
  { capability: "Optimize", valueDriver: "Reduce Cost", name: "Energy Optimization", description: "Optimize energy consumption across facilities, equipment, and operations", appliesWhere: "Energy costs are significant; consumption can be shifted or reduced; operational flexibility exists" },
  
  // OPTIMIZE - Grow Revenue
  { capability: "Optimize", valueDriver: "Grow Revenue", name: "Dynamic Pricing Optimization", description: "Optimize prices based on demand, competition, inventory, and customer segments", appliesWhere: "Pricing flexibility exists; demand varies; competitive pricing matters" },
  { capability: "Optimize", valueDriver: "Grow Revenue", name: "Promotion Optimization", description: "Optimize promotional spend, timing, and targeting for maximum ROI", appliesWhere: "Promotional budget exists; promotion effectiveness varies; historical promotion data available" },
  { capability: "Optimize", valueDriver: "Grow Revenue", name: "Channel Mix Optimization", description: "Optimize marketing spend allocation across channels", appliesWhere: "Multiple marketing channels are used; channel effectiveness varies; attribution data exists" },
  { capability: "Optimize", valueDriver: "Grow Revenue", name: "Assortment Optimization", description: "Optimize product mix and assortment by location, channel, or segment", appliesWhere: "Product assortment decisions are made; space or capacity is limited; demand varies by location" },
  
  // OPTIMIZE - Mitigate Risk
  { capability: "Optimize", valueDriver: "Mitigate Risk", name: "Audit Sample Optimization", description: "Optimize audit sampling for maximum risk coverage with limited resources", appliesWhere: "Audit resources are limited; population exceeds capacity; risk levels vary" },
  { capability: "Optimize", valueDriver: "Mitigate Risk", name: "Inspection Prioritization", description: "Optimize inspection schedules and priorities based on risk levels", appliesWhere: "Inspections are required; inspection capacity is limited; risk varies across entities" },
  { capability: "Optimize", valueDriver: "Mitigate Risk", name: "Portfolio Risk Optimization", description: "Optimize portfolio allocation for risk-adjusted returns", appliesWhere: "Portfolio decisions are made; risk tolerance is defined; diversification is valued" },
  
  // OPTIMIZE - Improve CX
  { capability: "Optimize", valueDriver: "Improve CX", name: "Wait Time Optimization", description: "Optimize queuing, scheduling, and service delivery to minimize customer wait", appliesWhere: "Customers wait for service; wait time affects satisfaction; service capacity can be adjusted" },
  { capability: "Optimize", valueDriver: "Improve CX", name: "Personalization Optimization", description: "Optimize content, offers, and experiences for individual customer preferences", appliesWhere: "Personalization is possible; customer preferences vary; personalization affects engagement" },
  { capability: "Optimize", valueDriver: "Improve CX", name: "Journey Optimization", description: "Optimize customer journey touchpoints, sequencing, and channel mix", appliesWhere: "Customer journey spans multiple touchpoints; journey data is captured" },
  
  // OPTIMIZE - Improve EX
  { capability: "Optimize", valueDriver: "Improve EX", name: "Workload Balancing", description: "Optimize work distribution across teams and individuals", appliesWhere: "Work is assignable; workload imbalance exists; capacity varies across resources" },
  { capability: "Optimize", valueDriver: "Improve EX", name: "Learning Path Optimization", description: "Optimize training sequences and learning paths for skill development", appliesWhere: "Training programs exist; learning paths can be customized; skill development is tracked" },
  { capability: "Optimize", valueDriver: "Improve EX", name: "Shift Preference Optimization", description: "Optimize schedules to accommodate employee preferences while meeting demand", appliesWhere: "Shift work exists; employee preferences vary; schedule flexibility is possible" },
  
  // OPTIMIZE - Accelerate Speed
  { capability: "Optimize", valueDriver: "Accelerate Speed", name: "Process Bottleneck Optimization", description: "Identify and optimize constraints limiting process throughput", appliesWhere: "Processes have measurable throughput; bottlenecks exist; process data is available" },
  { capability: "Optimize", valueDriver: "Accelerate Speed", name: "Approval Routing Optimization", description: "Optimize approval workflows for speed while maintaining controls", appliesWhere: "Approval workflows exist; routing rules can be optimized; approval delays occur" },
  { capability: "Optimize", valueDriver: "Accelerate Speed", name: "Resource Allocation Optimization", description: "Optimize resource assignment across projects or tasks for throughput", appliesWhere: "Resources are shared across work; allocation decisions are made; utilization varies" },
  
  // DETECT - Reduce Cost
  { capability: "Detect", valueDriver: "Reduce Cost", name: "Process Anomaly Detection", description: "Detect deviations from expected process execution patterns", appliesWhere: "Processes have expected patterns; deviations indicate issues; process data is captured" },
  { capability: "Detect", valueDriver: "Reduce Cost", name: "Spend Anomaly Detection", description: "Detect unusual spending patterns, outliers, or policy violations", appliesWhere: "Spending occurs; spending policies exist; anomalies indicate waste or fraud" },
  { capability: "Detect", valueDriver: "Reduce Cost", name: "Equipment Anomaly Detection", description: "Detect abnormal equipment behavior indicating potential failure", appliesWhere: "Equipment is monitored; sensor data exists; failures are costly" },
  
  // DETECT - Grow Revenue
  { capability: "Detect", valueDriver: "Grow Revenue", name: "Opportunity Detection", description: "Detect sales opportunities from behavioral signals and triggers", appliesWhere: "Customer behavior is tracked; buying signals exist; timely outreach improves conversion" },
  { capability: "Detect", valueDriver: "Grow Revenue", name: "Trend Detection", description: "Detect emerging market, customer, or product trends", appliesWhere: "Trends inform strategy; trend data is available; early detection is valuable" },
  { capability: "Detect", valueDriver: "Grow Revenue", name: "Competitor Move Detection", description: "Detect competitive actions requiring strategic response", appliesWhere: "Competitive landscape matters; competitor information is available; timely response is valuable" },
  
  // DETECT - Mitigate Risk
  { capability: "Detect", valueDriver: "Mitigate Risk", name: "Fraud Pattern Detection", description: "Detect fraudulent activity patterns across transactions or behaviors", appliesWhere: "Fraud is a risk; transaction or behavior data exists; patterns indicate fraud" },
  { capability: "Detect", valueDriver: "Mitigate Risk", name: "Security Threat Detection", description: "Detect cybersecurity threats, intrusions, and suspicious activity", appliesWhere: "Systems are networked; security monitoring exists; threats are real" },
  { capability: "Detect", valueDriver: "Mitigate Risk", name: "Quality Defect Detection", description: "Detect product or service quality issues before customer impact", appliesWhere: "Quality matters; defects occur; detection before delivery is possible" },
  { capability: "Detect", valueDriver: "Mitigate Risk", name: "Compliance Violation Detection", description: "Detect policy or regulatory violations in activities or transactions", appliesWhere: "Compliance requirements exist; violations occur; activity data is captured" },
  
  // DETECT - Improve CX
  { capability: "Detect", valueDriver: "Improve CX", name: "Customer Issue Detection", description: "Detect emerging customer problems before escalation", appliesWhere: "Customer issues occur; early signals exist; intervention prevents escalation" },
  { capability: "Detect", valueDriver: "Improve CX", name: "Sentiment Shift Detection", description: "Detect changes in customer sentiment indicating satisfaction issues", appliesWhere: "Customer sentiment matters; sentiment can be measured; shifts indicate problems" },
  { capability: "Detect", valueDriver: "Improve CX", name: "Service Failure Detection", description: "Detect service delivery failures in real-time", appliesWhere: "Services are delivered; failures impact customers; real-time monitoring is possible" },
  
  // DETECT - Improve EX
  { capability: "Detect", valueDriver: "Improve EX", name: "Burnout Signal Detection", description: "Detect early signs of employee burnout from behavioral patterns", appliesWhere: "Employee wellbeing matters; burnout signals are detectable; intervention is possible" },
  { capability: "Detect", valueDriver: "Improve EX", name: "Engagement Drop Detection", description: "Detect declining employee engagement before turnover", appliesWhere: "Engagement matters; engagement signals exist; disengagement precedes turnover" },
  { capability: "Detect", valueDriver: "Improve EX", name: "Misconduct Pattern Detection", description: "Detect concerning behavioral patterns indicating misconduct risk", appliesWhere: "Misconduct is a risk; behavioral data exists; patterns indicate risk" },
  
  // DETECT - Accelerate Speed
  { capability: "Detect", valueDriver: "Accelerate Speed", name: "Blocker Detection", description: "Detect process blockers and delays requiring intervention", appliesWhere: "Processes have dependencies; blockers cause delays; blocker data is visible" },
  { capability: "Detect", valueDriver: "Accelerate Speed", name: "Exception Detection", description: "Detect items requiring manual intervention or special handling", appliesWhere: "Automated processes exist; exceptions occur; manual handling is needed" },
  { capability: "Detect", valueDriver: "Accelerate Speed", name: "Deadline Risk Detection", description: "Detect projects or tasks at risk of missing deadlines", appliesWhere: "Deadlines exist; slippage is costly; progress is tracked" },
  
  // CONVERSE - Reduce Cost
  { capability: "Converse", valueDriver: "Reduce Cost", name: "Customer Self-Service Bot", description: "Handle routine customer inquiries without human agent involvement", appliesWhere: "High volume of routine inquiries; inquiries are resolvable via information; agent costs are significant" },
  { capability: "Converse", valueDriver: "Reduce Cost", name: "IT Help Desk Bot", description: "Resolve common IT issues through guided troubleshooting", appliesWhere: "IT support requests are frequent; many issues are routine; self-resolution is possible" },
  { capability: "Converse", valueDriver: "Reduce Cost", name: "HR FAQ Bot", description: "Answer employee questions about policies, benefits, and procedures", appliesWhere: "HR inquiries are frequent; answers are policy-based; HR staff time is valuable" },
  
  // CONVERSE - Grow Revenue
  { capability: "Converse", valueDriver: "Grow Revenue", name: "Sales Assistant Bot", description: "Guide customers through product selection and purchase process", appliesWhere: "Products require guidance; customer questions affect purchase; sales capacity is limited" },
  { capability: "Converse", valueDriver: "Grow Revenue", name: "Lead Qualification Bot", description: "Engage and qualify inbound leads through conversational assessment", appliesWhere: "Lead volume exceeds capacity; qualification criteria exist; early engagement matters" },
  { capability: "Converse", valueDriver: "Grow Revenue", name: "Upsell/Cross-sell Bot", description: "Recommend additional products during customer interactions", appliesWhere: "Cross-sell opportunities exist; recommendations can be personalized; interaction touchpoints exist" },
  
  // CONVERSE - Mitigate Risk
  { capability: "Converse", valueDriver: "Mitigate Risk", name: "Compliance Guidance Bot", description: "Guide users through compliant processes and procedures", appliesWhere: "Compliance processes are complex; user errors create risk; guidance reduces violations" },
  { capability: "Converse", valueDriver: "Mitigate Risk", name: "Safety Reporting Bot", description: "Facilitate incident and safety reporting through conversational interface", appliesWhere: "Safety reporting is required; reporting barriers exist; timely reporting matters" },
  { capability: "Converse", valueDriver: "Mitigate Risk", name: "Policy Clarification Bot", description: "Answer questions about policies and procedures to ensure compliance", appliesWhere: "Policies are complex; policy questions are frequent; misunderstanding creates risk" },
  
  // CONVERSE - Improve CX
  { capability: "Converse", valueDriver: "Improve CX", name: "Customer Support Bot", description: "Provide 24/7 conversational customer support for inquiries and issues", appliesWhere: "Customer support is needed; issues span predictable categories; immediate response is valued" },
  { capability: "Converse", valueDriver: "Improve CX", name: "Appointment Scheduling Bot", description: "Handle appointment scheduling through natural conversation", appliesWhere: "Appointments are scheduled; scheduling is manual; availability must be checked" },
  { capability: "Converse", valueDriver: "Improve CX", name: "Order Status Bot", description: "Provide order updates and handle order-related inquiries", appliesWhere: "Orders are placed; customers ask about status; order data is accessible" },
  
  // CONVERSE - Improve EX
  { capability: "Converse", valueDriver: "Improve EX", name: "Employee Onboarding Bot", description: "Guide new hires through onboarding tasks and questions", appliesWhere: "Onboarding is complex; new hires have many questions; HR capacity is limited" },
  { capability: "Converse", valueDriver: "Improve EX", name: "Benefits Navigation Bot", description: "Help employees understand and select benefits options", appliesWhere: "Benefits are complex; employees have questions; enrollment periods exist" },
  { capability: "Converse", valueDriver: "Improve EX", name: "IT Troubleshooting Bot", description: "Guide employees through technical issue resolution", appliesWhere: "Technical issues occur; many issues have known solutions; self-resolution is possible" },
  
  // CONVERSE - Accelerate Speed
  { capability: "Converse", valueDriver: "Accelerate Speed", name: "Expert Finder Bot", description: "Connect users with the right experts or resources quickly", appliesWhere: "Expertise is distributed; finding experts takes time; expertise directory exists" },
  { capability: "Converse", valueDriver: "Accelerate Speed", name: "Process Navigation Bot", description: "Guide users through complex processes step by step", appliesWhere: "Processes are complex; users need guidance; process errors are costly" },
  { capability: "Converse", valueDriver: "Accelerate Speed", name: "Knowledge Search Bot", description: "Find information through conversational search interface", appliesWhere: "Knowledge base exists; search is frequent; finding information takes time" },
  
  // PERCEIVE - Reduce Cost
  { capability: "Perceive", valueDriver: "Reduce Cost", name: "Visual Quality Inspection", description: "Inspect products for defects using computer vision", appliesWhere: "Products have visual quality criteria; defects are visible; inspection is manual" },
  { capability: "Perceive", valueDriver: "Reduce Cost", name: "Document Digitization", description: "Convert physical documents to digital format via OCR", appliesWhere: "Physical documents exist; digital access is needed; manual transcription is costly" },
  { capability: "Perceive", valueDriver: "Reduce Cost", name: "Meter/Gauge Reading", description: "Automate reading of analog displays, meters, and gauges", appliesWhere: "Analog displays exist; readings are taken manually; reading frequency is high" },
  
  // PERCEIVE - Grow Revenue
  { capability: "Perceive", valueDriver: "Grow Revenue", name: "Visual Search", description: "Enable product search and discovery via image upload", appliesWhere: "Visual products are sold; customers have reference images; text search is limiting" },
  { capability: "Perceive", valueDriver: "Grow Revenue", name: "Shelf Analytics", description: "Analyze retail shelf placement, availability, and compliance", appliesWhere: "Products are sold in retail; shelf position matters; compliance is required" },
  { capability: "Perceive", valueDriver: "Grow Revenue", name: "Customer Traffic Analysis", description: "Analyze foot traffic patterns for layout and staffing optimization", appliesWhere: "Physical locations exist; traffic patterns matter; layout affects sales" },
  
  // PERCEIVE - Mitigate Risk
  { capability: "Perceive", valueDriver: "Mitigate Risk", name: "Safety Monitoring", description: "Detect safety hazards and violations via video or sensor analysis", appliesWhere: "Safety hazards exist; monitoring is required; visual detection is possible" },
  { capability: "Perceive", valueDriver: "Mitigate Risk", name: "Access Control", description: "Verify identity through facial recognition or biometrics", appliesWhere: "Access must be controlled; identity verification is needed; physical access points exist" },
  { capability: "Perceive", valueDriver: "Mitigate Risk", name: "Damage Assessment", description: "Assess damage from images for claims or repairs", appliesWhere: "Damage occurs; assessment is needed; images are available" },
  
  // PERCEIVE - Improve CX
  { capability: "Perceive", valueDriver: "Improve CX", name: "Visual Try-On", description: "Enable virtual product try-on using augmented reality", appliesWhere: "Products are worn or displayed; fit or appearance matters; physical trial is limited" },
  { capability: "Perceive", valueDriver: "Improve CX", name: "Emotion Detection", description: "Detect customer emotions during interactions for service adaptation", appliesWhere: "Customer interactions occur; emotions affect experience; video or voice is captured" },
  { capability: "Perceive", valueDriver: "Improve CX", name: "Accessibility Enhancement", description: "Convert visual or audio content for accessibility needs", appliesWhere: "Content accessibility matters; content is visual or audio; accessibility requirements exist" },
  
  // PERCEIVE - Improve EX
  { capability: "Perceive", valueDriver: "Improve EX", name: "Workspace Safety Monitoring", description: "Monitor workplace for safety compliance and hazards", appliesWhere: "Workplace safety matters; hazards can be detected visually; monitoring is required" },
  { capability: "Perceive", valueDriver: "Improve EX", name: "Ergonomic Assessment", description: "Analyze workstation setup for ergonomic improvement", appliesWhere: "Workstations exist; ergonomic issues cause injury; visual assessment is possible" },
  { capability: "Perceive", valueDriver: "Improve EX", name: "Meeting Transcription", description: "Convert meeting audio to searchable, shareable text", appliesWhere: "Meetings occur; audio is recorded; transcription is valuable" },
  
  // PERCEIVE - Accelerate Speed
  { capability: "Perceive", valueDriver: "Accelerate Speed", name: "Automated Data Entry from Images", description: "Extract and enter data from photos, scans, and screenshots", appliesWhere: "Data exists in images; manual data entry is current; volume is significant" },
  { capability: "Perceive", valueDriver: "Accelerate Speed", name: "Video Summarization", description: "Create summaries and key moments from video content", appliesWhere: "Video content exists; watching full videos is time-consuming; key moments are extractable" },
  { capability: "Perceive", valueDriver: "Accelerate Speed", name: "Real-time Translation", description: "Translate speech or text in real-time across languages", appliesWhere: "Multiple languages are involved; real-time communication is needed; translation delay is costly" },
];

// Color schemes
const capabilityColors = {
  Predict: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-300' },
  Generate: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-300' },
  Extract: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-300' },
  Optimize: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-300' },
  Detect: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-300' },
  Converse: { bg: 'bg-pink-100', text: 'text-pink-800', border: 'border-pink-300' },
  Perceive: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-300' },
};

const valueDriverColors = {
  'Reduce Cost': { bg: 'bg-emerald-50', text: 'text-emerald-700' },
  'Grow Revenue': { bg: 'bg-blue-50', text: 'text-blue-700' },
  'Mitigate Risk': { bg: 'bg-amber-50', text: 'text-amber-700' },
  'Improve CX': { bg: 'bg-violet-50', text: 'text-violet-700' },
  'Improve EX': { bg: 'bg-rose-50', text: 'text-rose-700' },
  'Accelerate Speed': { bg: 'bg-sky-50', text: 'text-sky-700' },
};

const capabilities = ['Predict', 'Generate', 'Extract', 'Optimize', 'Detect', 'Converse', 'Perceive'];
const valueDrivers = ['Reduce Cost', 'Grow Revenue', 'Mitigate Risk', 'Improve CX', 'Improve EX', 'Accelerate Speed'];

export default function AIRapidMobilizationTool() {
  const [view, setView] = useState('matrix'); // matrix, list, heatmap
  const [selectedCapabilities, setSelectedCapabilities] = useState(new Set(capabilities));
  const [selectedValueDrivers, setSelectedValueDrivers] = useState(new Set(valueDrivers));
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedArchetype, setSelectedArchetype] = useState(null);
  const [showFilters, setShowFilters] = useState(false);

  // Filter archetypes
  const filteredArchetypes = useMemo(() => {
    return archetypes.filter(a => {
      const matchesCapability = selectedCapabilities.has(a.capability);
      const matchesValueDriver = selectedValueDrivers.has(a.valueDriver);
      const matchesSearch = searchTerm === '' || 
        a.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        a.description.toLowerCase().includes(searchTerm.toLowerCase());
      return matchesCapability && matchesValueDriver && matchesSearch;
    });
  }, [selectedCapabilities, selectedValueDrivers, searchTerm]);

  // Toggle capability filter
  const toggleCapability = (cap) => {
    const newSet = new Set(selectedCapabilities);
    if (newSet.has(cap)) {
      newSet.delete(cap);
    } else {
      newSet.add(cap);
    }
    setSelectedCapabilities(newSet);
  };

  // Toggle value driver filter
  const toggleValueDriver = (vd) => {
    const newSet = new Set(selectedValueDrivers);
    if (newSet.has(vd)) {
      newSet.delete(vd);
    } else {
      newSet.add(vd);
    }
    setSelectedValueDrivers(newSet);
  };

  // Matrix view
  const MatrixView = () => (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr>
            <th className="p-2 border bg-gray-50 font-semibold text-sm">Capability / Value</th>
            {valueDrivers.filter(vd => selectedValueDrivers.has(vd)).map(vd => (
              <th key={vd} className={`p-2 border text-xs font-semibold ${valueDriverColors[vd].bg} ${valueDriverColors[vd].text}`}>
                {vd}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {capabilities.filter(cap => selectedCapabilities.has(cap)).map(cap => (
            <tr key={cap}>
              <td className={`p-2 border font-semibold text-sm ${capabilityColors[cap].bg} ${capabilityColors[cap].text}`}>
                {cap}
              </td>
              {valueDrivers.filter(vd => selectedValueDrivers.has(vd)).map(vd => {
                const cellArchetypes = filteredArchetypes.filter(
                  a => a.capability === cap && a.valueDriver === vd
                );
                return (
                  <td key={`${cap}-${vd}`} className="p-1 border align-top">
                    <div className="space-y-1">
                      {cellArchetypes.map(a => (
                        <button
                          key={a.name}
                          onClick={() => setSelectedArchetype(a)}
                          className={`w-full text-left text-xs p-1.5 rounded hover:bg-gray-100 transition-colors ${
                            selectedArchetype?.name === a.name ? 'bg-blue-100 ring-1 ring-blue-400' : ''
                          }`}
                        >
                          {a.name}
                        </button>
                      ))}
                    </div>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  // List view
  const ListView = () => (
    <div className="space-y-2 max-h-[500px] overflow-y-auto">
      {filteredArchetypes.map(a => (
        <button
          key={a.name}
          onClick={() => setSelectedArchetype(a)}
          className={`w-full text-left p-3 rounded-lg border transition-all hover:shadow-md ${
            selectedArchetype?.name === a.name 
              ? 'border-blue-400 bg-blue-50 shadow-md' 
              : 'border-gray-200 bg-white hover:border-gray-300'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <div className="flex-1">
              <div className="font-semibold text-gray-900">{a.name}</div>
              <div className="text-sm text-gray-600 mt-1">{a.description}</div>
            </div>
            <div className="flex flex-col gap-1">
              <span className={`text-xs px-2 py-0.5 rounded ${capabilityColors[a.capability].bg} ${capabilityColors[a.capability].text}`}>
                {a.capability}
              </span>
              <span className={`text-xs px-2 py-0.5 rounded ${valueDriverColors[a.valueDriver].bg} ${valueDriverColors[a.valueDriver].text}`}>
                {a.valueDriver}
              </span>
            </div>
          </div>
        </button>
      ))}
    </div>
  );

  // Heatmap view
  const HeatmapView = () => {
    const getCellCount = (cap, vd) => {
      return archetypes.filter(a => a.capability === cap && a.valueDriver === vd).length;
    };
    const maxCount = Math.max(...capabilities.flatMap(cap => 
      valueDrivers.map(vd => getCellCount(cap, vd))
    ));

    return (
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-3 border bg-gray-50 font-semibold">AI Capability</th>
              {valueDrivers.map(vd => (
                <th key={vd} className="p-3 border bg-gray-50 font-semibold text-sm">{vd}</th>
              ))}
              <th className="p-3 border bg-gray-50 font-semibold">Total</th>
            </tr>
          </thead>
          <tbody>
            {capabilities.map(cap => {
              const rowTotal = valueDrivers.reduce((sum, vd) => sum + getCellCount(cap, vd), 0);
              return (
                <tr key={cap}>
                  <td className={`p-3 border font-semibold ${capabilityColors[cap].bg} ${capabilityColors[cap].text}`}>
                    {cap}
                  </td>
                  {valueDrivers.map(vd => {
                    const count = getCellCount(cap, vd);
                    const intensity = count / maxCount;
                    return (
                      <td 
                        key={`${cap}-${vd}`} 
                        className="p-3 border text-center font-semibold cursor-pointer hover:ring-2 hover:ring-blue-400"
                        style={{ 
                          backgroundColor: `rgba(59, 130, 246, ${intensity * 0.6})`,
                          color: intensity > 0.5 ? 'white' : 'inherit'
                        }}
                        onClick={() => {
                          setSelectedCapabilities(new Set([cap]));
                          setSelectedValueDrivers(new Set([vd]));
                          setView('list');
                        }}
                      >
                        {count}
                      </td>
                    );
                  })}
                  <td className="p-3 border text-center font-bold bg-gray-100">{rowTotal}</td>
                </tr>
              );
            })}
            <tr className="font-bold">
              <td className="p-3 border bg-gray-100">Total</td>
              {valueDrivers.map(vd => {
                const colTotal = capabilities.reduce((sum, cap) => sum + getCellCount(cap, vd), 0);
                return <td key={vd} className="p-3 border text-center bg-gray-100">{colTotal}</td>;
              })}
              <td className="p-3 border text-center bg-gray-200">{archetypes.length}</td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">AI Opportunity Rapid Mobilization</h1>
              <p className="text-gray-500 text-sm mt-1">131 MECE Archetypes • 7 Capabilities × 6 Value Drivers</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setView('matrix')}
                className={`p-2 rounded ${view === 'matrix' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
              >
                <Grid3X3 size={20} />
              </button>
              <button
                onClick={() => setView('list')}
                className={`p-2 rounded ${view === 'list' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
              >
                <List size={20} />
              </button>
              <button
                onClick={() => setView('heatmap')}
                className={`p-2 rounded ${view === 'heatmap' ? 'bg-blue-100 text-blue-700' : 'bg-gray-100 text-gray-600'}`}
              >
                <BarChart3 size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-4">
          <div className="flex items-center gap-4 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Search archetypes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-400 focus:border-blue-400"
              />
            </div>

            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg border ${
                showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : 'bg-white border-gray-300'
              }`}
            >
              <Filter size={18} />
              Filters
              {(selectedCapabilities.size < 7 || selectedValueDrivers.size < 6) && (
                <span className="bg-blue-600 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {7 - selectedCapabilities.size + 6 - selectedValueDrivers.size}
                </span>
              )}
            </button>

            {/* Reset */}
            <button
              onClick={() => {
                setSelectedCapabilities(new Set(capabilities));
                setSelectedValueDrivers(new Set(valueDrivers));
                setSearchTerm('');
              }}
              className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
            >
              Reset
            </button>

            {/* Count */}
            <div className="text-sm text-gray-500">
              {filteredArchetypes.length} of {archetypes.length} archetypes
            </div>
          </div>

          {/* Expanded filters */}
          {showFilters && (
            <div className="mt-4 pt-4 border-t grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Capabilities */}
              <div>
                <div className="text-sm font-semibold text-gray-700 mb-2">AI Capabilities</div>
                <div className="flex flex-wrap gap-2">
                  {capabilities.map(cap => (
                    <button
                      key={cap}
                      onClick={() => toggleCapability(cap)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                        selectedCapabilities.has(cap)
                          ? `${capabilityColors[cap].bg} ${capabilityColors[cap].text} ${capabilityColors[cap].border} border`
                          : 'bg-gray-100 text-gray-400 border border-gray-200'
                      }`}
                    >
                      {selectedCapabilities.has(cap) && <Check size={14} className="inline mr-1" />}
                      {cap}
                    </button>
                  ))}
                </div>
              </div>

              {/* Value Drivers */}
              <div>
                <div className="text-sm font-semibold text-gray-700 mb-2">Value Drivers</div>
                <div className="flex flex-wrap gap-2">
                  {valueDrivers.map(vd => (
                    <button
                      key={vd}
                      onClick={() => toggleValueDriver(vd)}
                      className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                        selectedValueDrivers.has(vd)
                          ? `${valueDriverColors[vd].bg} ${valueDriverColors[vd].text} border border-current`
                          : 'bg-gray-100 text-gray-400 border border-gray-200'
                      }`}
                    >
                      {selectedValueDrivers.has(vd) && <Check size={14} className="inline mr-1" />}
                      {vd}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Archetype browser */}
          <div className="lg:col-span-2 bg-white rounded-lg shadow-sm p-4">
            {view === 'matrix' && <MatrixView />}
            {view === 'list' && <ListView />}
            {view === 'heatmap' && <HeatmapView />}
          </div>

          {/* Detail panel */}
          <div className="bg-white rounded-lg shadow-sm p-4">
            {selectedArchetype ? (
              <div>
                <div className="flex items-start justify-between mb-4">
                  <h2 className="text-xl font-bold text-gray-900">{selectedArchetype.name}</h2>
                  <button 
                    onClick={() => setSelectedArchetype(null)}
                    className="p-1 hover:bg-gray-100 rounded"
                  >
                    <X size={20} className="text-gray-400" />
                  </button>
                </div>

                <div className="flex gap-2 mb-4">
                  <span className={`px-3 py-1 rounded-full text-sm ${capabilityColors[selectedArchetype.capability].bg} ${capabilityColors[selectedArchetype.capability].text}`}>
                    {selectedArchetype.capability}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm ${valueDriverColors[selectedArchetype.valueDriver].bg} ${valueDriverColors[selectedArchetype.valueDriver].text}`}>
                    {selectedArchetype.valueDriver}
                  </span>
                </div>

                <div className="space-y-4">
                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-1">Description</h3>
                    <p className="text-gray-600">{selectedArchetype.description}</p>
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-gray-700 mb-1">Applies Where</h3>
                    <p className="text-gray-600 text-sm">{selectedArchetype.appliesWhere}</p>
                  </div>

                  <div className="pt-4 border-t">
                    <h3 className="text-sm font-semibold text-gray-700 mb-2">Quick Assessment</h3>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Data Available?</span>
                        <div className="flex gap-1">
                          {['Yes', 'Partial', 'No'].map(opt => (
                            <button key={opt} className="px-2 py-1 border rounded text-xs hover:bg-gray-50">
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Strategic Fit?</span>
                        <div className="flex gap-1">
                          {['High', 'Medium', 'Low'].map(opt => (
                            <button key={opt} className="px-2 py-1 border rounded text-xs hover:bg-gray-50">
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Complexity?</span>
                        <div className="flex gap-1">
                          {['Low', 'Medium', 'High'].map(opt => (
                            <button key={opt} className="px-2 py-1 border rounded text-xs hover:bg-gray-50">
                              {opt}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-gray-400 py-12">
                <Info size={48} className="mb-4" />
                <p className="text-center">Select an archetype to view details</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
