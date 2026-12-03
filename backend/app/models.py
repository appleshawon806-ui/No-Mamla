"""Pydantic models for PathSathi BD API."""

from typing import Literal, Optional
from pydantic import BaseModel, Field


VehicleType = Literal["motorcycle", "car", "common"]
VerificationStatus = Literal["verified", "needs_verification", "amendment_note"]
RuleKind = Literal["enacted_law", "safety_guideline", "amendment_note"]


class LawRecord(BaseModel):
    """Structured Bangladesh road transport legal or safety record."""

    id: str
    category: str
    categoryLabelBn: str
    categoryLabelEn: str
    vehicleType: VehicleType
    titleBn: str
    titleEn: str
    descriptionBn: str
    descriptionEn: str
    legalAct: str
    sectionNumber: str
    ruleNumber: str
    applicability: str
    applicabilityBn: str
    applicabilityEn: str
    penaltyBn: str
    penaltyEn: str
    demeritPoints: Optional[int] = None
    ruleKind: RuleKind = "enacted_law"
    sourceName: str
    sourceUrl: str
    effectiveDate: str
    lastVerifiedAt: str
    verificationStatus: VerificationStatus = "verified"


class RoadSign(BaseModel):
    """Structured Bangladesh traffic sign record."""

    id: str
    code: str
    category: Literal["regulatory", "warning", "informatory"]
    categoryLabelBn: str
    categoryLabelEn: str
    titleBn: str
    titleEn: str
    purposeBn: str
    purposeEn: str
    shape: str
    svgType: str
    reference: str
    sourceUrl: str
    lastVerifiedAt: str


class EmergencyContactBase(BaseModel):
    """Fields for creating or updating an emergency contact."""

    nameBn: str = Field(..., min_length=2, max_length=120)
    nameEn: str = Field(..., min_length=2, max_length=120)
    phone: str = Field(..., min_length=3, max_length=30)
    category: Literal["national", "fire", "transport", "police", "medical", "personal"] = "personal"
    descriptionBn: str = Field(..., min_length=2, max_length=300)
    descriptionEn: str = Field(..., min_length=2, max_length=300)
    availability: str = Field(default="24/7", max_length=60)
    sourceName: str = Field(default="User Verified Contact", max_length=120)
    sourceUrl: str = Field(default="", max_length=300)


class EmergencyContact(EmergencyContactBase):
    """Full emergency contact record stored in SQLite."""

    id: str
    isOfficial: bool = False
    isEditable: bool = True
    lastVerifiedAt: str


class CategorySummary(BaseModel):
    """Summary of a law category for filtering."""

    code: str
    labelBn: str
    labelEn: str
    vehicleType: VehicleType
    count: int


class GarageVehicleBase(BaseModel):
    """Fields for adding or updating a vehicle in My Garage."""

    vehicleKind: Literal["motorcycle", "car"]
    brand: str = Field(..., min_length=1, max_length=60)
    model: str = Field(..., min_length=1, max_length=80)
    year: int = Field(..., ge=1960, le=2030)
    color: str = Field(default="#047857", min_length=3, max_length=40)
    colorName: str = Field(default="Emerald Green", max_length=40)
    engineCc: Optional[int] = Field(default=None, ge=40, le=8000)
    registrationNumber: str = Field(default="", max_length=60)


class GarageVehicle(GarageVehicleBase):
    """Saved vehicle record stored in SQLite."""

    id: str
    isActive: bool = False
    createdAt: str
    updatedAt: str


UpdateCategory = Literal[
    "brta_announcement",
    "legal_update",
    "traffic_regulation",
    "gov_notification",
    "driving_license",
    "vehicle_registration",
    "road_safety",
]

UpdateRuleNature = Literal[
    "enacted_law",
    "published_rules",
    "proposed_amendment",
    "announcement",
    "safety_advice",
]


class LegalUpdate(BaseModel):
    """Verified Bangladesh traffic and legal update record."""

    id: str
    titleBn: str
    titleEn: str
    summaryBn: str
    summaryEn: str
    fullDetailsBn: str
    fullDetailsEn: str
    category: UpdateCategory
    categoryLabelBn: str
    categoryLabelEn: str
    ruleNature: UpdateRuleNature
    publicationDate: str
    effectiveDate: str
    lastVerifiedAt: str
    verificationStatus: VerificationStatus = "verified"
    sourceName: str
    sourceUrl: str


class SearchResponse(BaseModel):
    """Global bilingual search response."""

    query: str
    totalResults: int
    laws: list[LawRecord]
    signs: list[RoadSign]
    emergency: list[EmergencyContact]
    vehicles: list[GarageVehicle] = []
    updates: list[LegalUpdate] = []


class OfficialSourceInfo(BaseModel):
    """Official Bangladesh government source metadata."""

    id: str
    nameBn: str
    nameEn: str
    descriptionBn: str
    descriptionEn: str
    url: str
    category: str
