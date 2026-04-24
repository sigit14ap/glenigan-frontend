export const toCompany = (dto) => ({
  id: dto.company_id,
  name: dto.company_name,
  projectCount: dto.total_project,
  totalValueGbp: dto.total_value,
});

export const toCompanies = (dtos) => (dtos || []).map(toCompany);
