from sqlalchemy import create_engine, Column, Integer, String, Text,Boolean,ForeignKey, DateTime, Float, func
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = "mysql+pymysql://amit:amit123@localhost:3306/startup"
engine = create_engine(DATABASE_URL,
                    echo=True,
                    pool_pre_ping=True)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

class StartupApplication(Base):
    __tablename__ = "applications"

    id = Column(Integer, primary_key=True, index=True)
    startup_name = Column(String(255), index=True, nullable=False)
    website_url = Column(String(255), nullable=False)
    founder_name = Column(String(255), nullable=False)
    contact_email = Column(String(255), index=True, nullable=False)
    contact_number = Column(String(50), nullable=False)
    linkedin_profile = Column(String(255), nullable=True)
    headquarters_location = Column(String(255), nullable=True)
    year_of_incorporation = Column(Integer, nullable=True)
    
    amount_raising = Column(Float)
    deal_score = Column(Integer)
    created_at = Column(DateTime, nullable = True)

    problem_statement = Column(Text, nullable = True)
    solution_overview = Column(Text, nullable = True)
    current_stage = Column(String(255), nullable = True)
    business_model = Column(String(255), nullable = True)
    industry = Column(String(255), nullable = True)

    problem_statement = Column(Text, nullable = True)
    solution_overview = Column(Text, nullable = True)
    industry = Column(String(255), index=True, nullable = True)
    business_model = Column(String(255), nullable = True)
    current_stage = Column(String(255), nullable = True)

    core_product_description = Column(Text, nullable = True)
    technology_stack = Column(Text, nullable=True)
    unique_value_proposition = Column(Text, nullable = True)
    ip_patents = Column(Text, nullable=True)
    demo_link = Column(String(255), nullable=True)

    target_market_details = Column(Text, nullable=True)
    customer_segment = Column(String(255), nullable = True)
    key_competitors = Column(Text, nullable=True)
    competitive_advantage = Column(Text, nullable = True)

    current_revenue_monthly = Column(Float, nullable=True)
    growth_rate_percentage = Column(Float, nullable=True)
    number_of_customers = Column(Integer, nullable=True)
    key_partnerships = Column(Text, nullable=True)
    notable_achievements = Column(Text, nullable=True)

    funding_raised_till_date = Column(Float, nullable=True)
    investors = Column(Text, nullable=True)
    burn_rate_monthly = Column(Float, nullable=True)
    runway_months = Column(Integer, nullable=True)
    revenue_projections = Column(Text, nullable=True)

    amount_raising = Column(Float, nullable = True)
    funding_stage = Column(String(100), nullable = True)
    equity_offered_percentage = Column(Float, nullable=True)
    use_of_funds = Column(Text, nullable = True)

    founder_background = Column(Text, nullable = True)
    core_team_members = Column(Text, nullable=True)
    advisors_mentors = Column(Text, nullable=True)

    why_fsv_capital = Column(Text, nullable=True)
    fsv_value_add = Column(Text, nullable=True)
    open_to_mentorship = Column(Boolean, default=True, nullable = True)

    pitch_deck_url = Column(String(255), nullable=True)
    financial_model_url = Column(String(255), nullable=True)
    additional_documents_url = Column(String(255), nullable=True)


    is_company_registered = Column(Boolean, nullable = True)
    has_legal_issues = Column(Boolean, default=False, nullable = True)
    legal_issues_explanation = Column(Text, nullable=True)
    consent_to_share = Column(Boolean, default=False, nullable = True)

    application_status = Column(String(50), default="Pending Review", nullable = True)
    deal_score = Column(Integer, nullable=True)
    created_at = Column(DateTime, default=func.now(), nullable = True)
    updated_at = Column(DateTime, default=func.now(), onupdate=func.now(), nullable=False)

Base.metadata.create_all(bind=engine)