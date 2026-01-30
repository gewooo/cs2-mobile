// GENERATED CODE - DO NOT MODIFY BY HAND

part of 'service_category.dart';

// **************************************************************************
// JsonSerializableGenerator
// **************************************************************************

_$ServiceCategoryImpl _$$ServiceCategoryImplFromJson(
  Map<String, dynamic> json,
) => _$ServiceCategoryImpl(
  id: (json['id'] as num).toInt(),
  name: json['name'] as String,
  description: json['description'] as String?,
  iconUrl: json['icon_url'] as String?,
  createdAt: DateTime.parse(json['created_at'] as String),
);

Map<String, dynamic> _$$ServiceCategoryImplToJson(
  _$ServiceCategoryImpl instance,
) => <String, dynamic>{
  'id': instance.id,
  'name': instance.name,
  'description': instance.description,
  'icon_url': instance.iconUrl,
  'created_at': instance.createdAt.toIso8601String(),
};
