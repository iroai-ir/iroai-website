import type { SpacerDividerBlockData } from '@/contracts/blocks'

/** Controlled vertical whitespace and optional architectural divider line. */
export function SpacerDividerBlock({ block }: { block: SpacerDividerBlockData }) {
  return (
    <div className="pk-container pk-spacer" data-size={block.size || 'md'} data-rule={block.rule || 'none'}>
      {block.rule && block.rule !== 'none' ? <hr className="pk-spacer__rule" /> : null}
    </div>
  )
}
