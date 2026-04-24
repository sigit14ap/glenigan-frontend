const parseDate = (raw) => new Date(String(raw).replace(' ', 'T'));

const slugOf = (raw) => String(raw).trim().toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const initialsOf = (name) => String(name).split(/\s+/).slice(0, 2)
  .map((w) => w.charAt(0)).join('').toUpperCase();

export function toProject(dto) {
  const companyName = dto.company_name || dto.company || 'Unknown company';
  const areas = dto.areas ? dto.areas.slice() : (dto.area ? [dto.area] : []);
  return {
    id: dto.project_id || slugOf((dto.project_name || '') + '-' + companyName + '-' + dto.project_start),
    name: dto.project_name,
    start: parseDate(dto.project_start),
    end: parseDate(dto.project_end),
    companyId: dto.company_id || slugOf(companyName),
    companyName,
    valueGbp: dto.project_value,
    areas,
    description: dto.description,
    initials: initialsOf(dto.project_name || ''),
  };
}

export const toProjects = (dtos) => (dtos || []).map(toProject);

export const toPageMeta = (dto) => ({
  page: dto.page,
  perPage: dto.per_page,
  total: dto.total,
  totalPages: dto.total_pages,
});
