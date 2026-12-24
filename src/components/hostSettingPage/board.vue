<template>
	<div>
		<div class="row">
			<div class="col-12 mx-2 mb-1">{{ setting.title }}</div>
		</div>
		<div class="row mt-1 px-2">
			<div class="col-6">
				<div class="col-12 flex-center justify-content-start align-items-end mx-1 mb-2">
					<div
						v-for="(num, role) in setting.countOfRole"
						:key="setting.id + '-' + role + '-' + num"
						style="display: contents;"
					>
						<div
							v-show="num > 0 && _.get(roleCard, [role, 'position'], '') == 'wolves'"
							v-for="n in num"
							:key="n"
							class="role-dot-tag fs-7 wolves-bg-color"
							:class="{'n-high-light': _.indexOf(setting.highLightRole, role) < 0}"
						>
							{{ roleCard[role].shortName }}
						</div>
					</div>
				</div>

				<div class="col-12 flex-center justify-content-start align-items-end mx-1 mb-2">
					<div
						v-for="(num, role) in setting.countOfRole"
						:key="setting.id + '-' + role + '-' + num"
						style="display: contents;"
					>
						<div
							v-show="num > 0 && _.get(roleCard, [role, 'position'], '') == 'priesthood'"
							v-for="n in num"
							:key="n"
							class="role-dot-tag fs-7 priesthood-bg-color"
							:class="{'n-high-light': _.indexOf(setting.highLightRole, role) < 0}"
						>
							{{ roleCard[role].shortName }}
						</div>
					</div>
				</div>

				<div class="col-12 flex-center justify-content-start align-items-end mx-1 mb-2">
					<div
						v-for="(num, role) in setting.countOfRole"
						:key="setting.id + '-' + role + '-' + num"
						style="display: contents;"
					>
						<div
							v-show="num > 0 && _.get(roleCard, [role, 'position'], '') == 'villagers'"
							v-for="n in num"
							:key="n"
							class="role-dot-tag fs-7 villagers-bg-color"
							:class="{'n-high-light': _.indexOf(setting.highLightRole, role) < 0}"
						>
							{{ roleCard[role].shortName }}
						</div>
					</div>
				</div>
			</div>
			<div class="col-6">
				<div v-for="line in summary" :key="line" class="rule-line">・{{ line }}</div>
			</div>
		</div>
	</div>
</template>

<script>
export default {
	name: "board",
	props: {
		setting: {
			type: Object,
			default: function() {
				return {};
			},
		},
		roleCard: {
			type: Object,
			default: function() {
				return {};
			},
		},
	},
	computed: {
		summary: function() {
			var count = {wolves: 0, priesthood: 0, villagers: 0};
			_.forEach(this.setting.countOfRole, (num, role) => {
				count[this.roleCard[role].position] += num;
			});
			return [
				_.sum(_.values(count)) + " 人",
				count.wolves + " 狼",
				count.priesthood + " 神",
				count.villagers + " 民",
			];
		},
	},
};
</script>
