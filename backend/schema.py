from pydantic import BaseModel, HttpUrl, EmailStr
from typing import Optional

class StartupCreate(BaseModel):
    startup_name: str
    website_url: HttpUrl       
    founder_name: str
    contact_email: EmailStr     
    contact_number: str
    linkedin_profile: Optional[HttpUrl] = None
    headquarters_location: Optional[str] = None
    year_of_incorporation: Optional[int] = None

    problem_statement: Optional[str] = None
    solution_overview: Optional[str] = None
    industry: str
    business_model: Optional[str] = None
    current_stage: str

    core_product_description: Optional[str] = None
    technology_stack: Optional[str] = None
    unique_value_proposition: Optional[str] = None
    ip_patents: Optional[str] = None
    demo_link: Optional[HttpUrl] = None

    target_market_details: Optional[str] = None
    customer_segment: Optional[str] = None
    key_competitors: Optional[str] = None
    competitive_advantage: Optional[str] = None

    current_revenue_monthly: Optional[float] = None
    growth_rate_percentage: Optional[float] = None
    number_of_customers: Optional[int] = None
    key_partnerships: Optional[str] = None
    notable_achievements: Optional[str] = None

    funding_raised_till_date: Optional[float] = None
    investors: Optional[str] = None
    burn_rate_monthly: Optional[float] = None
    runway_months: Optional[int] = None
    revenue_projections: Optional[str] = None

    amount_raising: float
    funding_stage: Optional[str] = None
    equity_offered_percentage: Optional[float] = None
    use_of_funds: Optional[str] = None

    founder_background: Optional[str] = None
    core_team_members: Optional[str] = None
    advisors_mentors: Optional[str] = None

    why_fsv_capital: Optional[str] = None
    fsv_value_add: Optional[str] = None
    open_to_mentorship: bool = True

    pitch_deck_url: Optional[str] = None
    financial_model_url: Optional[str] = None
    additional_documents_url: Optional[str] = None

    is_company_registered: Optional[str] = None
    has_legal_issues: bool = False
    legal_issues_explanation: Optional[str] = None
    consent_to_share: bool = False

    class Config:
        from_attributes = True