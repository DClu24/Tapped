import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Chip, ChipDot } from '../components/ui/Chip';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { PageHeader } from '../components/ui/PageHeader';
import { EmptyState } from '../components/ui/EmptyState';
import { Skeleton, SkeletonCard, SkeletonTapCard } from '../components/ui/Skeleton';

export default function ComponentDemo() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <PageHeader
        title="Component Library"
        description="A showcase of all UI components in the Drafted design system"
        stats={[
          { label: 'Components', value: 7 },
          { label: 'Variants', value: 20 },
        ]}
      />

      {/* Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle>Default Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary">This is a basic card with default padding.</p>
            </CardContent>
          </Card>

          <Card hover>
            <CardHeader>
              <CardTitle>Hover Card</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary">This card has a hover effect.</p>
            </CardContent>
          </Card>

          <Card padding="lg">
            <CardHeader>
              <CardTitle>Large Padding</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-text-secondary">This card has large padding.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Chips */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Chips</h2>
        <Card>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-text-muted mb-2">Status Variants</p>
              <div className="flex flex-wrap gap-2">
                <Chip variant="on">
                  <ChipDot variant="on" />
                  On Tap
                </Chip>
                <Chip variant="kicked">
                  <ChipDot variant="kicked" />
                  Kicked
                </Chip>
                <Chip variant="coming">
                  <ChipDot variant="coming" />
                  Coming Soon
                </Chip>
                <Chip variant="default">
                  <ChipDot variant="default" />
                  Default
                </Chip>
                <Chip variant="accent">
                  <ChipDot variant="accent" />
                  Accent
                </Chip>
              </div>
            </div>

            <div>
              <p className="text-sm text-text-muted mb-2">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Chip size="sm" variant="accent">Small</Chip>
                <Chip size="md" variant="accent">Medium</Chip>
                <Chip size="lg" variant="accent">Large</Chip>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Buttons */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Buttons</h2>
        <Card>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm text-text-muted mb-2">Variants</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>

            <div>
              <p className="text-sm text-text-muted mb-2">Sizes</p>
              <div className="flex flex-wrap items-center gap-2">
                <Button size="sm" variant="primary">Small</Button>
                <Button size="md" variant="primary">Medium</Button>
                <Button size="lg" variant="primary">Large</Button>
              </div>
            </div>

            <div>
              <p className="text-sm text-text-muted mb-2">States</p>
              <div className="flex flex-wrap gap-2">
                <Button variant="primary" loading>Loading...</Button>
                <Button variant="primary" disabled>Disabled</Button>
                <Button variant="primary" fullWidth>Full Width</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Inputs */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Inputs</h2>
        <Card>
          <CardContent className="space-y-4">
            <Input
              label="Email Address"
              type="email"
              placeholder="Enter your email"
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              }
            />

            <Input
              label="Search"
              type="search"
              placeholder="Search beers..."
              icon={
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              }
            />

            <Input
              label="Error Example"
              type="text"
              placeholder="This field has an error"
              error="This field is required"
            />
          </CardContent>
        </Card>
      </section>

      {/* Empty States */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Empty States</h2>
        <Card>
          <CardContent>
            <EmptyState
              icon={
                <svg className="w-16 h-16" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                </svg>
              }
              title="No items found"
              description="Try adjusting your filters or search query"
              action={<Button variant="primary">Clear Filters</Button>}
            />
          </CardContent>
        </Card>
      </section>

      {/* Skeleton Loaders */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Skeleton Loaders</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <SkeletonCard />
          <SkeletonTapCard />
          <div className="space-y-3">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-4 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-32 w-full" />
          </div>
        </div>
      </section>

      {/* Color Palette */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card>
            <CardContent className="p-0">
              <div className="h-24 bg-accent rounded-t-lg" />
              <div className="p-3">
                <p className="text-sm font-semibold">Accent</p>
                <p className="text-xs text-text-muted">#f59e0b</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="h-24 bg-status-on rounded-t-lg" />
              <div className="p-3">
                <p className="text-sm font-semibold">On Tap</p>
                <p className="text-xs text-text-muted">#10b981</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="h-24 bg-status-kicked rounded-t-lg" />
              <div className="p-3">
                <p className="text-sm font-semibold">Kicked</p>
                <p className="text-xs text-text-muted">#ef4444</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-0">
              <div className="h-24 bg-status-coming rounded-t-lg" />
              <div className="p-3">
                <p className="text-sm font-semibold">Coming Soon</p>
                <p className="text-xs text-text-muted">#3b82f6</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Typography */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold text-text-primary mb-4">Typography</h2>
        <Card>
          <CardContent className="space-y-3">
            <p className="text-4xl font-bold text-text-primary">Heading 4XL</p>
            <p className="text-3xl font-bold text-text-primary">Heading 3XL</p>
            <p className="text-2xl font-bold text-text-primary">Heading 2XL</p>
            <p className="text-xl font-semibold text-text-primary">Heading XL</p>
            <p className="text-lg font-medium text-text-primary">Heading LG</p>
            <p className="text-base text-text-primary">Body Text - Primary</p>
            <p className="text-base text-text-secondary">Body Text - Secondary</p>
            <p className="text-sm text-text-muted">Small Text - Muted</p>
            <p className="text-xs text-text-muted">Extra Small - Labels</p>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
